# ianw000.github.io
Personal portfolio website showcasing my game development, software engineering, graphic design, and UI/UX projects.

The initial migration targets high-fidelity desktop reconstruction and GitHub
Pages deployment. Validate at 1920, 1440, 1280 and 1024 px. The existing
wrapping navigation and basic narrow-width safeguards remain part of the
foundation. Dedicated mobile navigation and page design are deferred.
See the [migration roadmap](docs/MIGRATION_ROADMAP.md).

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

## Assets and fonts

`asset-library/` is the Git-ignored location for private originals and
`asset-inventory.csv`. A fresh checkout has no private library. Maintain an
independent backup and confirm it before relocating originals. Production
builds use selected imports in `src/assets/` and approved stable files in
`public/`. Astro writes deployable output to the ignored `dist/` directory.

The temporary `/foundation-check/` route includes the global palette, logo,
font specimens, full-width and constrained sections, and a local color
override. Tab through the links to inspect keyboard focus. Use the browser's
reduced-motion emulation to compare the alternate section's link treatment.
Both foundation routes use `BaseLayout.astro`. See the
[design system](docs/DESIGN_SYSTEM.md) for style and layout conventions.

At widths of 1024 px or more, `/foundation-check/` also shows the desktop
header over a contrasting backdrop. Scroll and return to the top to check
the background, hover GAME, and Tab through the logo and links to check
focus. The menu links use technical preview destinations.

The portfolio shells at `/`, `/game/`, `/graphic/`, `/ui-ux/` and `/about/`
use the shared production destination map. On Home, increment the counter,
scroll down, and activate either the logo or HOME. The document and counter
state are preserved. Try CONTACT from a different route and from About,
reload `/about/#contact`, then use ABOUT and browser history to check the
destinations. Narrow widths show an interim wrapping navigation list.
The site uses local WOFF2 files with bundled licenses. See the
[asset manifest](docs/ASSET_MANIFEST.md) for sources and the
[project status](docs/PROJECT_STATUS.md) for validation and remaining work.
