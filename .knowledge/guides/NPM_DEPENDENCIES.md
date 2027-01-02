# NPM dependencies

`package.json` declares the supported direct dependency ranges; `package-lock.json` records the exact reproducible installation. Check those files for versions rather than maintaining a second version list here.

## Runtime packages

| Packages                                   | Use                                              |
| ------------------------------------------ | ------------------------------------------------ |
| `react`, `react-dom`                       | Application rendering and hooks                  |
| `react-router-dom`                         | Client-side routes and navigation                |
| `bootstrap`, `bootswatch`                  | Bootstrap SCSS and locally packaged theme assets |
| `bootstrap-icons`, `react-bootstrap-icons` | Icon fonts and SVG components                    |
| `react-bootstrap`                          | Bootstrap React components                       |
| `date-fns`                                 | About and article date formatting                |
| `leaflet`, `react-leaflet`                 | Weather maps                                     |
| `@microsoft/signalr`                       | Chat hub connection                              |
| `react-markdown`                           | Chat message rendering                           |
| `zod`                                      | Runtime data and environment validation          |

## Development packages

| Packages                                                                             | Use                                                               |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `@azure/static-web-apps-cli`                                                         | Optional Azure emulator through `dev:swa` and `preview:swa`       |
| `vite`, `@vitejs/plugin-react`                                                       | Development server, JSX transforms and production bundling        |
| `@rollup/plugin-strip`                                                               | Production console/assert stripping                               |
| `vite-plugin-static-copy`                                                            | Packaged fonts, RSS, repository data and deployment configuration |
| `fontawesome-free`                                                                   | Fonts referenced by `src/css/fontawesome-custom.css`              |
| `sass`                                                                               | `build-css` and `watch-css`                                       |
| `@typescript/native`                                                                 | Explicit native compiler for build and type checking              |
| `typescript`                                                                         | TypeScript 6 API compatibility package for lint tooling           |
| `@types/node`, `@types/react`, `@types/react-dom`, `@types/leaflet`                  | Directly used type declarations                                   |
| `eslint`, `@eslint/js`, `typescript-eslint`, `globals`                               | Lint configuration and TypeScript rules                           |
| `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`                           | Hooks and Fast Refresh checks                                     |
| `vitest`, `@vitest/coverage-v8`, `@vitest/ui`                                        | Tests, enforced coverage and optional test UI                     |
| `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` | Component rendering, interaction and assertions                   |
| `jsdom`                                                                              | Test browser environment                                          |
| `concurrently`                                                                       | Combined Vite and Sass development processes                      |
| `rimraf`                                                                             | Generated build output and cache cleanup                          |
| `tsx`                                                                                | TypeScript SEO generation scripts                                 |
| `prettier`, `husky`, `lint-staged`                                                   | Formatting and commit gates                                       |
| `npm-check-updates`                                                                  | Dependency update commands                                        |

## Compatibility constraints

DOM assertions use jest-dom 8, whose [release notes](https://github.com/testing-library/jest-dom/releases/tag/v8.0.0) explicitly support Vitest 5 and drop older Vitest versions. This matches the existing test runner; type checking and the full coverage suite verify the matcher integration. The project publishes no fixed support end date for jest-dom majors.

The test environment uses jsdom 31.3. Its [major release](https://github.com/jsdom/jsdom/releases/tag/v31.0.0) improves CSS/cascade behavior and parsing fidelity, and changes the optional canvas backend. No canvas backend is installed here. Type checking and all 204 existing tests pass without changing assertions or coverage thresholds. jsdom publishes no fixed support end date for its major versions.

The `@typescript/native` alias resolves to TypeScript 7.1.2 for CLI compilation. The `typescript` alias resolves to `@typescript/typescript6` for the API expected by typescript-eslint. Build, type-check and pre-commit explicitly invoke `node node_modules/@typescript/native/bin/tsc`; an unqualified `tsc` can select the compatibility compiler. [Upstream still requires TypeScript 6 as `typescript`](https://typescript-eslint.io/users/dependency-versions/#typescript-7), so do not replace that alias solely because an update tool reports TypeScript 7.

Sass stays on the latest 1.x line. [Sass 2 removes legacy color functions](https://github.com/sass/dart-sass/releases/tag/2.0.0) still used by Bootstrap 5.3's `_functions.scss`, including `red()`, `green()`, `blue()` and `opacity()`. Upgrading requires compatible Bootstrap SCSS first. The Sass project does not publish a fixed support end date for these release lines.

Chat uses SignalR 11.0.0. [Microsoft supports cross-version connections between supported clients and servers](https://learn.microsoft.com/en-us/aspnet/core/signalr/client-features?view=aspnetcore-11.0). Live checks against the configured public hub verified two negotiated connect/disconnect cycles and automatic WebSocket reconnection after a forced client disconnect, with no chat messages sent. Version 11 adds authentication refresh when the server supports it; this application does not opt into that feature. SignalR follows the [.NET support lifecycle](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core), which lists November 14, 2028 for version 11.

## Maintenance

The Azure emulator's `rimraf` dependency is overridden to the root `rimraf` range (`$rimraf`). Its old 5.x dependency pins vulnerable `glob` and `minimatch` lines. [Rimraf 6's breaking change](https://github.com/isaacs/rimraf/blob/v6.0.0/CHANGELOG.md) drops Node versions below 20; this repository already requires Node 26. The published emulator references rimraf only in its own development scripts, not its runtime modules. Remove the scoped override when the emulator declares a patched cleanup chain itself. Rimraf does not publish a fixed support end date.

The inherited `cookie`, `tmp`, `esbuild` and `adm-zip` security overrides have upper bounds at their next breaking release. An unbounded minimum is unsafe: fresh resolution can select an incompatible API, as `cookie@2` does by removing the `parse` export used by React Router. Review these bounds alongside upstream consumer support when updating the overrides.

Use Node.js 26 and npm 12.2.0, as required by the constitution:

```sh
npm ci
npm audit
npm outdated
npm run update:check
npm run build:ci
```

For compatible direct updates, use `npm exec -- ncu --target minor --upgrade --reject npm`, review the manifest diff, then run `npm install` and `npm audit fix`. The `npm` rejection preserves the constitution's exact package-manager contract. Do not use `npm audit fix --force` to cross compatibility boundaries without review.

Direct-package checks do not cover all installed versions. Also inspect `npm outdated --all` and `npm update --dry-run --ignore-scripts`, then use `npm update` to refresh transitive dependencies within their consumers' ranges. Keep the security override bounds in place and review version-qualified `allowScripts` entries when native build tools update. Validate the resulting lockfile with a clean installation and the full CI command.

Review major releases separately, including release notes, peer requirements and application behavior. Security fixes may also require reviewing a constrained transitive dependency; document every override and its removal condition. See [Security](SECURITY.md) for audit scope and current limitations.

The five `api/proxy-*/package.json` manifests declare no dependencies; the handlers use native platform APIs.
