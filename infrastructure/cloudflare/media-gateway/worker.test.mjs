import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.mjs";

const URL = "https://gateway.example/home-hero.mp4";
const KEY = "home-hero.mp4";
const SIZE = 21_614_261;
const PAGES = "https://ianw000.github.io";
const CANONICAL = "https://www.ianwang.info";

// Node has web streams but lacks Cloudflare's wire-level length handling.
globalThis.FixedLengthStream = class extends TransformStream {
  constructor(expected) {
    let remaining = expected;
    super({
      transform(chunk, controller) {
        remaining -= chunk.byteLength;
        if (remaining < 0) throw new Error("Long stream");
        controller.enqueue(chunk);
      },
      flush() {
        if (remaining !== 0) throw new Error("Short stream");
      },
    });
  }
};

function fixture({ missing, fail, size = SIZE, failStream } = {}) {
  const operations = [];
  let cancelled = false;
  function read(method, key, options) {
    operations.push({ method, key, range: options?.range });
    assert.equal(operations.length, 1, "more than one binding call");
    assert.equal(key, KEY);
    if (fail) throw new Error("Private storage error");
    if (missing) return null;
    if (method === "head") return { size };
    let position = options?.range?.offset ?? 0;
    let remaining = options?.range?.length ?? size;
    return {
      size,
      body: new ReadableStream({
        pull(controller) {
          if (failStream) return controller.error(new Error("Interrupted stream"));
          if (remaining === 0) return controller.close();
          const chunk = new Uint8Array(Math.min(remaining, 65_536));
          chunk.fill(7);
          chunk[0] = position % 251;
          controller.enqueue(chunk);
          position += chunk.byteLength;
          remaining -= chunk.byteLength;
        },
        cancel() { cancelled = true; },
      }),
    };
  }
  const handlers = {
    get: (...args) => read("get", ...args),
    head: (...args) => read("head", ...args),
  };
  const binding = new Proxy(handlers, {
    get(target, property) {
      assert.ok(Object.hasOwn(target, property), `unexpected binding access: ${String(property)}`);
      return target[property];
    },
  });
  return { env: { MEDIA_BUCKET: binding }, operations, wasCancelled: () => cancelled };
}

function request({ url = URL, method = "GET", headers, body } = {}, env) {
  return worker.fetch(new Request(url, { method, headers, body }), env);
}

function assertMedia(response, length) {
  assert.equal(response.headers.get("content-type"), "video/mp4");
  assert.equal(response.headers.get("content-length"), String(length));
  assert.equal(response.headers.get("accept-ranges"), "bytes");
  assert.equal(response.headers.get("cache-control"), "private, max-age=3600, no-transform");
}

test("full GET streams the representation in one get", async () => {
  const { env, operations } = fixture();
  const result = await request({}, env);
  assert.equal(result.status, 200);
  assertMedia(result, SIZE);
  assert.equal(result.headers.get("content-range"), null);
  let bytes = 0;
  let chunks = 0;
  for await (const chunk of result.body) {
    chunks++;
    bytes += chunk.length;
  }
  assert.equal(bytes, SIZE);
  assert.ok(chunks > 1);
  assert.deepEqual(operations, [{ method: "get", key: KEY, range: undefined }]);
});

test("HEAD ignores a valid Range, returns headers and calls only head", async () => {
  const { env, operations } = fixture();
  const result = await request({ method: "HEAD", headers: { Range: "bytes=0-1" } }, env);
  assert.equal(result.status, 200);
  assertMedia(result, SIZE);
  assert.equal(result.headers.get("content-range"), null);
  assert.equal(result.body, null);
  assert.deepEqual(operations, [{ method: "head", key: KEY, range: undefined }]);
});

for (const [value, offset, length] of [
  ["bytes=0-1", 0, 2],
  ["bytes=123-321", 123, 199],
  ["bytes=21614257-", SIZE - 4, 4],
  ["bytes=-17", SIZE - 17, 17],
  ["BYTES=21614260-99999999999999999999", SIZE - 1, 1],
  ["bytes=-99999999999999999999", 0, SIZE],
  ["bytes=0-", 0, SIZE],
]) {
  test(`GET ${value} returns 206 with one bounded get`, async () => {
    const { env, operations } = fixture();
    const result = await request({ headers: { Range: value } }, env);
    assert.equal(result.status, 206);
    assertMedia(result, length);
    assert.equal(result.headers.get("content-range"), `bytes ${offset}-${offset + length - 1}/${SIZE}`);
    const body = new Uint8Array(await result.arrayBuffer());
    assert.equal(body.byteLength, length);
    assert.equal(body[0], offset % 251);
    assert.deepEqual(operations, [{ method: "get", key: KEY, range: { offset, length } }]);
  });
}

for (const [label, options, status] of [
  ["unknown path", { url: "https://gateway.example/other.mp4" }, 404],
  ["query", { url: URL + "?x=1" }, 404],
  ["unsupported method", { method: "POST" }, 405],
  ["request with declared body", { headers: { "Content-Length": "5" } }, 400],
  ["OPTIONS with body", { method: "OPTIONS", body: "unexpected" }, 400],
  ["missing offsets", { headers: { Range: "bytes=-" } }, 400],
  ["malformed HEAD range", { method: "HEAD", headers: { Range: "bytes=x" } }, 400],
  ["unsupported unit", { headers: { Range: "items=0-2" } }, 400],
  ["multipart range", { headers: { Range: "bytes=0-1,4-7", "If-Range": '"old"' } }, 400],
  ["oversized header", { headers: { Range: "bytes=" + "9".repeat(300) + "-" } }, 400],
  ["start outside", { headers: { Range: "bytes=21614261-" } }, 416],
  ["end before start", { headers: { Range: "bytes=5-4" } }, 416],
  ["zero suffix", { headers: { Range: "bytes=-0" } }, 416],
]) {
  test(`${label} returns ${status} without storage`, async () => {
    const { env, operations } = fixture();
    const result = await request(options, env);
    assert.equal(result.status, status);
    assert.equal(result.headers.get("cache-control"), "no-store");
    if (status === 416) {
      assert.equal(result.headers.get("content-range"), `bytes */${SIZE}`);
      assert.equal(result.headers.get("accept-ranges"), "bytes");
    }
    if (status === 405) assert.equal(result.headers.get("allow"), "GET, HEAD, OPTIONS");
    assert.deepEqual(operations, []);
  });
}

test("If-Range safely falls back to a full GET with one operation", async () => {
  const { env, operations } = fixture();
  const result = await request({ headers: { Range: "bytes=0-1", "If-Range": '"old"' } }, env);
  assert.equal(result.status, 200);
  assertMedia(result, SIZE);
  await result.body.cancel();
  assert.deepEqual(operations, [{ method: "get", key: KEY, range: undefined }]);
});

test("missing binding fails closed", async () => {
  const result = await request({}, {});
  assert.equal(result.status, 503);
  assert.equal(result.headers.get("cache-control"), "no-store");
});

for (const method of ["GET", "HEAD"]) {
  for (const [label, settings, status] of [
    ["missing object", { missing: true }, 404],
    ["storage failure", { fail: true }, 503],
    ["different object size", { size: SIZE + 1 }, 503],
  ]) {
    test(`${method}: ${label} uses one operation and returns ${status}`, async () => {
      const { env, operations, wasCancelled } = fixture(settings);
      const result = await request({ method }, env);
      assert.equal(result.status, status);
      assert.equal(result.body, null);
      assert.equal(result.headers.get("cache-control"), "no-store");
      assert.deepEqual(operations, [{ method: method.toLowerCase(), key: KEY, range: undefined }]);
      if (method === "GET" && settings.size) assert.equal(wasCancelled(), true);
    });
  }
}

test("a late stream error reaches the consumer without a retry", async () => {
  const { env, operations } = fixture({ failStream: true });
  const result = await request({ headers: { Range: "bytes=0-1" } }, env);
  assert.equal(result.status, 206);
  await assert.rejects(result.arrayBuffer(), /Interrupted stream/);
  assert.equal(operations.length, 1);
});

for (const origin of [PAGES, CANONICAL, "https://other.example", null]) {
  test(`media CORS for ${origin ?? "no Origin"}`, async () => {
    const { env, operations } = fixture();
    const headers = { Range: "bytes=0-1" };
    if (origin) headers.Origin = origin;
    const result = await request({ headers }, env);
    const allowed = origin === PAGES || origin === CANONICAL;
    assert.equal(result.status, 206);
    assert.equal(result.headers.get("access-control-allow-origin"), allowed ? origin : null);
    assert.equal(result.headers.get("access-control-expose-headers"), allowed ? "Accept-Ranges, Content-Range" : null);
    assert.equal(result.headers.get("access-control-allow-credentials"), null);
    assert.equal(result.headers.get("vary"), "Origin");
    assert.equal((await result.arrayBuffer()).byteLength, 2);
    assert.equal(operations.length, 1);
  });
}

for (const [origin, method, names, status] of [
  [PAGES, "GET", "Range, If-Range", 204],
  [CANONICAL, "HEAD", "range", 204],
  ["https://other.example", "GET", "range", 403],
  [CANONICAL, "POST", "range", 403],
  [CANONICAL, "GET", "authorization", 403],
  [null, null, null, 204],
]) {
  test(`OPTIONS ${origin} ${method} ${names} returns ${status} without storage`, async () => {
    const { env, operations } = fixture();
    const headers = {};
    if (origin) headers.Origin = origin;
    if (method) headers["Access-Control-Request-Method"] = method;
    if (names) headers["Access-Control-Request-Headers"] = names;
    const result = await request({ method: "OPTIONS", headers }, env);
    assert.equal(result.status, status);
    assert.equal(result.body, null);
    assert.match(result.headers.get("vary"), /Access-Control-Request-Headers/);
    if (origin && status === 204) {
      assert.equal(result.headers.get("access-control-allow-methods"), "GET, HEAD");
      assert.equal(result.headers.get("access-control-allow-origin"), origin);
      assert.equal(result.headers.get("access-control-allow-headers"), "range, if-range");
    }
    assert.deepEqual(operations, []);
  });
}
