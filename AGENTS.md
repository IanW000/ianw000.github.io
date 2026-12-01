# Portfolio engineering instructions

Start with [current project status](docs/PROJECT_STATUS.md), the [roadmap](docs/MIGRATION_ROADMAP.md), and the [requirements](docs/FUNCTIONAL_REQUIREMENTS.md).

- Treat Wix and owner references as the design baseline. Preserve copy, artwork, fonts, layout, interactions, links, and project-specific composition. Record gaps and ask the owner before making ambiguous design decisions.
- Build static Astro pages with strict TypeScript and native CSS. Hydrate React only for stateful UI. Evaluate both gallery candidates before adopting either. Use Astro Image and Sharp for suitable images, FFmpeg for video, and YouTube embeds for gameplay. Keep the site deployable as static files on GitHub Pages.
- Use English, readable modules, type-safe data, and existing patterns. Keep originals private, process only approved assets, and review public references and media for rights, privacy, and size.
- Run the appropriate build, type checks, Playwright tests, and visual comparisons. Document actual evidence and limitations. Owner approval determines visual parity.
- Follow inspect, plan, approve, implement, test, report, review, and commit when authorized. Preserve user edits, history, and remotes. Obtain explicit authorization for destructive Git actions, commits, pushes, merges, deployment, production domain changes, and Wix cancellation. Keep Wix untouched. Never commit secrets, unauthorized media, or generated build files. Include the lockfile with an authorized source commit.
- Update project status, decisions, audit evidence, and acceptance checks as work progresses. See [design](docs/DESIGN_SYSTEM.md), [audit](docs/WEBSITE_AUDIT.md), [routes](docs/SITE_MAP.md), [assets](docs/ASSET_MANIFEST.md), [decisions](docs/ARCHITECTURE_DECISIONS.md), and [acceptance](docs/ACCEPTANCE_CRITERIA.md).
