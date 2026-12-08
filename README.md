# ianw000.github.io
Personal portfolio website showcasing my game development, software engineering, graphic design, and UI/UX projects.

The initial migration targets high-fidelity desktop reconstruction and GitHub
Pages deployment. Validate at 1920, 1440, 1280 and 1024 px. The existing
wrapping navigation and basic narrow-width safeguards remain part of the
foundation. Dedicated mobile navigation and page design are deferred.
See the [migration roadmap](docs/MIGRATION_ROADMAP.md).

Production is live at [www.ianwang.info](https://www.ianwang.info/) on accepted release `bc3a686`. The desktop-first delivery and remaining limitations are recorded in the [Project Closure record](docs/PROJECT_CLOSURE.md). See the [Owner Maintenance Guide](docs/MAINTENANCE_GUIDE.md) for content updates, manual publishing, and recovery.

## Development

The portfolio uses static Astro with strict TypeScript and React islands.
See [project status](docs/PROJECT_STATUS.md) and [contributor instructions](AGENTS.md).

Local validation uses Node.js 26.13.1 and npm 12.2.3. The exact Node baseline is
in `.node-version`, which the deployment workflow reads through
`setup-node` with `node-version-file`. Supported project engine ranges are
listed in `package.json`.

From PowerShell, use the Windows command shims:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Astro. The development server includes
`/foundation-state-check/` for the counter and the gallery verification
routes for interaction checks.

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

Preview serves the public `dist/` artifact. The verification build uses
`dist-verification/` and includes the local fixtures. Install Chromium once
and run the verification or release suite as needed.

```powershell
npx.cmd playwright install chromium
npm.cmd run test:e2e
npm.cmd run test:release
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
use the shared production destination map. On Home, scroll down and activate
either the logo or HOME. The document and hero playback are preserved. Use
`/foundation-state-check/` to verify counter state. Try CONTACT from a different route and from About,
reload `/about/#contact`, then use ABOUT and browser history to check the
destinations. Narrow widths show an interim wrapping navigation list.
The site uses local WOFF2 files with bundled licenses. See the
[asset manifest](docs/ASSET_MANIFEST.md) for sources and the
[project status](docs/PROJECT_STATUS.md) for validation and remaining work.
