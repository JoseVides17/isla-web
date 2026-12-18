# Migration plan

Source and target are in the same package: root static site to Angular standalone app under `src/`.

| ID | Source evidence | Target design | Dependencies | Validation | Status |
|---|---|---|---|---|---|
| 1. Add Angular workspace | No `package.json`, `src/`, or framework configuration | Angular CLI workspace with start/build scripts | None | Install dependencies; production build | done |
| 2. Implement app-shell and destination catalog | One root page and client script; 8 destination cards | Angular standalone component with typed records, responsive app navigation, search, filters, favorites, and empty state | 1 | `npm run build`; focused filter tests; browser interactions | done |
| 3. Restore visual and responsive behavior | Root stylesheet supports desktop/mobile and reduced motion | Modern trip-planner dashboard layout with responsive sidebar/mobile navigation | 2 | Browser at desktop and 390px mobile widths; verify no horizontal overflow | done |
| 4. Validate target runtime | No source runtime validator is available in this session | Angular CLI production build and serve app locally | 1–3 | Build, tests, local HTTP, browser flow passed; persisted runtime-tool result unavailable | partial |
| 5. Review and source cutover | Source files remain at root | User approved Angular cutover; remove old files after required validation gates | 4 | User approval received; persisted runtime-validation result still unavailable | blocked pending validation |

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Application framework | Static HTML/CSS/JS | Angular 21 standalone app | User requested Angular and a richer app-style distribution | Preserve static page; use another SPA framework | Production build, filter tests, and browser behavior passed | approved change |
| Development/build commands | None | `npm start`, `npm run build`, `npm test` | Required to run and validate the Angular application | Direct file opening | All three commands run successfully on Node v24.14.1 | approved change |
| Runtime floor | Not declared | Angular-supported Node: `^20.19.0 || ^22.12.0 || ^24.0.0` | Angular 21 CLI/runtime requirements | Retain static-only implementation | User approved; host Node v24.14.1 verified; minimum runtime not available | approved change |
| Production dependencies | None | Angular runtime | Required by the chosen framework | Keep static site | Production build passed | approved change |
| Static entrypoint | Root `index.html` | Preserve root source through review; Angular entry at `src/index.html` | Avoid deleting the source before target review | Immediate source deletion | Root files retained | preserved |

## Scope notes

- Feature parity includes all 8 destinations, category filters, case-insensitive search, result counts, no-result feedback, saved-place toggles, keyboard focus shortcut, navigation anchors, and responsive presentation.
- No backend, booking, pricing, or API behavior is implied.
- The runtime-validation MCP tool was not available in the session. Do not treat direct build/browser checks as a persisted runtime-validation result.
