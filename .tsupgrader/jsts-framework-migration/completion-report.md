# Migration incomplete

## Result

The Angular target is implemented and runs locally. The user approved the Angular cutover and Node.js support range; the original static page is still retained at the repository root because the required persisted runtime-validation tool was not available in this session. Angular 21's minimum Node version has also not been tested on this host.

## Validation evidence

| Check | Result | Evidence |
|---|---|---|
| Clean dependency install | Passed | `npm ci`; lockfile install completed on Node v24.14.1 |
| Angular production build | Passed | `npm run build`; generated `dist/isla-web` after clean install |
| Destination filter tests | Passed | `npm test`; 3 passed, 0 failed after clean install |
| App startup and HTTP | Passed | `npm start -- --host 127.0.0.1`; browser loaded `http://127.0.0.1:4200/` |
| Category, search, and favorites flow | Passed | Nature shows 2 places; searching “soplador” shows 1; saving then opening favorites shows Hoyo Soplador |
| Mobile layout | Passed | At 390px viewport, 8 destinations render, no horizontal overflow, Ctrl+K focuses search |
| Tool-managed runtime validation | Blocked | `typescript_validate_runtime` was not exposed in this session; no persisted eval-plan result |
| Minimum Node version | Blocked | Host Node v24.14.1 passed; Angular’s minimum compatible Node was not available for verification |

An initial Vitest run was blocked by Windows Application Control rejecting Rollup's native `.node` binary. The project now uses Node's built-in test runner, and all three focused tests pass.

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Application framework | Static HTML/CSS/JS | Angular 21 standalone app | User requested Angular and an app-style layout | Keep static page; use another SPA framework | Production build, tests, browser flow passed | approved change |
| Development/build commands | None | `npm start`, `npm run build`, `npm test` | Angular needs project scripts | Open static file directly | All commands passed on Node v24.14.1 | approved change |
| Runtime floor | Not declared | `^20.19.0 || ^22.12.0 || ^24.0.0` | Angular 21 compatibility requirement | Retain static-only implementation | User approved; current host v24.14.1 works; minimum not validated | approved change |
| Production dependencies | None | Angular runtime packages | Required for requested target framework | Keep source framework | Production build passed | approved change |
| Source entrypoint removal | Root static page | Not removed yet | The target cannot pass the required persisted runtime-validation gate in this session | Retain source temporarily; remove after validation | Root files remain intact; user approved cutover | preserved |

## Required gates before completion

- Run the repository's persisted runtime-validation workflow when its MCP tool is available.
- Validate the declared minimum supported Node version, `20.19.0`.
- After those gates pass, remove the original root-level `index.html`, `styles.css`, and `script.js`.

No CI, container, backend, or deployment consumers were found or changed.
