# ianw000.github.io
Personal portfolio website showcasing my game development, software engineering, graphic design, and UI/UX projects.

## Development

The foundation uses static Astro with strict TypeScript and React. The temporary
home page demonstrates build-time React output and a small hydrated counter.
See [project status](docs/PROJECT_STATUS.md) and [contributor instructions](AGENTS.md).

Local validation uses Node.js 26.13.1 and npm 12.2.3. The exact Node baseline is
in `.node-version`, which future GitHub Actions jobs can read through
`setup-node` with `node-version-file`. Supported project engine ranges are
listed in `package.json`.

From PowerShell, use the Windows command shims:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Astro. Click the counter, follow the foundation
check link, then reload the nested page. With JavaScript disabled, the page
text and link remain usable and the counter retains its initial value.

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

Preview serves the generated `dist/` output. To run automated tests, install
the browser once and run the suite. The suite builds and starts its own preview.

```powershell
npx.cmd playwright install chromium
npm.cmd run test:e2e
```
