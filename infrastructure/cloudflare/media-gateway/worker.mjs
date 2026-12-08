const OBJECT_KEY = "home-hero.mp4";
// This endpoint serves one immutable upload. Knowing its size lets the
// gateway answer 416 without spending a second operation on metadata.
const VIDEO_SIZE = 21_614_261;
const ORIGINS = new Set(["https://ianw000.github.io", "https://www.ianwang.info"]);
const METHODS = "GET, HEAD, OPTIONS";
const PREFLIGHT_HEADERS = ["range", "if-range"];

function responseHeaders(origin) {
  const headers = new Headers({ "Cache-Control": "no-store", Vary: "Origin" });
  if (ORIGINS.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Expose-Headers", "Accept-Ranges, Content-Range");
  }
  return headers;
}

function preflight(request, headers) {
  headers.set("Vary", "Origin, Access-Control-Request-Method, Access-Control-Request-Headers");
  headers.set("Allow", METHODS);
  const method = request.headers.get("Access-Control-Request-Method");
  const origin = request.headers.get("Origin");
  const requestedHeaders = request.headers.get("Access-Control-Request-Headers");
  if (method === null && origin === null && requestedHeaders === null) {
    return new Response(null, { status: 204, headers });
  }
  if (
    !ORIGINS.has(origin) ||
    (method !== "GET" && method !== "HEAD") ||
    (requestedHeaders !== null &&
      !requestedHeaders.split(",").every((name) => PREFLIGHT_HEADERS.includes(name.trim().toLowerCase())))
  ) {
    return new Response(null, { status: 403, headers });
  }
  headers.set("Access-Control-Allow-Methods", "GET, HEAD");
  headers.set("Access-Control-Allow-Headers", PREFLIGHT_HEADERS.join(", "));
  headers.set("Access-Control-Max-Age", "600");
  return new Response(null, { status: 204, headers });
}

function parseRange(value) {
  const match = value.length <= 256 && /^bytes=([0-9]*)-([0-9]*)$/i.exec(value);
  if (!match || (!match[1] && !match[2])) return { status: 400 };

  // The input contains only decimal digits. Any precision loss is well above
  // VIDEO_SIZE, where an offset is rejected and an end or suffix is clamped.
  if (!match[1]) {
    const length = Math.min(Number(match[2]), VIDEO_SIZE);
    return length ? { offset: VIDEO_SIZE - length, length } : { status: 416 };
  }
  const offset = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), VIDEO_SIZE - 1) : VIDEO_SIZE - 1;
  return offset > end ? { status: 416 } : { offset, length: end - offset + 1 };
}

function streamVideo(body, length) {
  // Workers derives the wire Content-Length from this fixed-length stream.
  const { readable, writable } = new FixedLengthStream(length);
  // A stream failure or client cancellation ends delivery without a retry.
  void body.pipeTo(writable).catch(() => {});
  return readable;
}

export default {
  async fetch(request, env) {
    const headers = responseHeaders(request.headers.get("Origin"));
    const reply = (status) => new Response(null, { status, headers });
    const url = new URL(request.url);
    if (url.pathname !== "/" + OBJECT_KEY || url.search) return reply(404);

    const { method } = request;
    if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
      headers.set("Allow", METHODS);
      return reply(405);
    }
    if (
      request.body !== null ||
      (request.headers.has("Content-Length") && request.headers.get("Content-Length") !== "0")
    ) return reply(400);
    if (method === "OPTIONS") return preflight(request, headers);

    const rangeHeader = request.headers.get("Range");
    const parsed = rangeHeader === null ? null : parseRange(rangeHeader);
    if (parsed?.status === 400) return reply(400);
    // HEAD ignores Range. With no published validators, If-Range falls back
    // to a full GET as it would for a validator that does not match.
    const range = method === "GET" && !request.headers.has("If-Range") ? parsed : null;
    if (range?.status === 416) {
      headers.set("Accept-Ranges", "bytes");
      headers.set("Content-Range", "bytes */" + VIDEO_SIZE);
      return reply(416);
    }

    const bucket = env?.MEDIA_BUCKET;
    if (!bucket) return reply(503);
    try {
      // Exactly one binding operation. There is no storage fallback.
      const object = method === "HEAD"
        ? await bucket.head(OBJECT_KEY)
        : await bucket.get(OBJECT_KEY, range ? { range } : undefined);
      if (object === null) return reply(404);
      if (object.size !== VIDEO_SIZE) {
        if (object.body) void object.body.cancel().catch(() => {});
        return reply(503);
      }

      const length = range?.length ?? VIDEO_SIZE;
      const body = method === "HEAD" ? null : streamVideo(object.body, length);
      headers.set("Cache-Control", "private, max-age=3600, no-transform");
      headers.set("Content-Type", "video/mp4");
      headers.set("Content-Length", String(length));
      headers.set("Accept-Ranges", "bytes");
      if (range) {
        headers.set("Content-Range", `bytes ${range.offset}-${range.offset + length - 1}/${VIDEO_SIZE}`);
      }
      return new Response(body, { status: range ? 206 : 200, headers });
    } catch {
      return reply(503);
    }
  },
};
