# Framework migration inventory

## Scope

- Repository and package directory: `C:\Users\vides\IdeaProjects\isla-web`
- Source path: root-level static site (`index.html`, `styles.css`, `script.js`)
- Target path: the same package, using Angular standalone components
- Source framework: browser-native HTML, CSS, and JavaScript; no package manifest or framework configuration existed.
- Target framework: Angular CLI 21 application.
- Official guidance: [Angular local setup](https://angular.dev/tools/cli/setup-local) and [Angular components](https://angular.dev/guide/components).
- Curated migration guide: none for vanilla HTML/JavaScript to Angular.

## Source units and behavior

| Family | Exact count | Source evidence | User-visible behavior |
|---|---:|---|---|
| Static entry page | 1 | `index.html` | Spanish travel catalog, hero, navigation, island advice, footer |
| Stylesheet | 1 | `styles.css` | Responsive desktop/mobile layout, destination cards, reduced-motion support |
| Client script | 1 | `script.js` | Four destination categories, text search, live result count, empty state, save toggle, Ctrl/Cmd+K shortcut |
| Destination records | 8 | Eight `.destination-card` elements in `index.html` | Johnny Cay, Acuario & Haynes Cay, La Piscinita, Rocky Cay, West View, Cueva de Morgan, Hoyo Soplador, Spratt Bight |

There are no existing routes, data services, API integrations, package scripts, tests, CI files, or deployment configuration.

## Source baseline

- State: `pristine-baseline` for the application source. The earlier browser-loaded source tree was the three root-level files above.
- `node --check .\script.js`: passed (exit code 0).
- Browser flow: selecting “Naturaleza” displayed 2 destinations; searching for “soplador” displayed 1; a non-matching query displayed the empty state.
- Source baseline was observed before modifying application source. The runtime-validation MCP tool was not available in this session, so no tool-managed baseline result could be persisted.
- Source runtime floor: not declared; no `package.json`, lockfile, or Node engine contract existed.
- Source install graph: none; no lockfile, package dependencies, native modules, or lifecycle scripts.

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Application framework | Static HTML/CSS/JS | Angular 21 standalone app | User requested a more modern app-style Angular implementation | Keep static site; another SPA framework | Angular CLI build and browser review pending | approved change |
| Development/build commands | None | Angular CLI `start`, `build`, `test`, `watch` scripts | Target framework needs local run/build entry points | Keep direct file opening only | Pending target build/start checks | approved change |
| Runtime floor | Not declared | `^20.19.0 || ^22.12.0 || ^24.0.0` | Required by Angular 21 | Avoid Angular CLI and keep static site | Current host is Node v24.14.1; minimum-runtime validation unavailable | approved change |
| Production dependencies | None | Angular runtime dependencies | Required by the requested target framework | Keep source framework | Production build and app behavior checks pending | approved change |
| Static root entrypoint | `index.html` is directly openable | Keep source files during review; Angular app uses `src/index.html` | Preserve source until target review/cutover | Delete old entrypoint immediately | No source files removed | preserved |

## Known baseline limitations

The runtime-validation tool was not exposed by tool discovery, so this inventory records direct source checks instead of a persisted runtime-validation result. The app has no declared tests or scripts to replay.
