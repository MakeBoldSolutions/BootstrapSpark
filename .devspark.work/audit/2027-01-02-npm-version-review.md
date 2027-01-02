# npm version review: January 2, 2027

## Scope

This follow-up checked the latest supported versions across all six package manifests, not just direct dependencies. The starting default branch was `923f688135b974a53eb4eada13a2fb51e7cfa617`. Work used `maintenance/npm-version-review-2027-01-02` with Node 26.7.0 and the constitution-required npm 12.2.0.

Three existing staged deletions (`pr_body.txt`, `pr_title.txt`, `test_output.txt`) were preserved and excluded from these dependency commits.

## Tools and results

- `npm run update:check` / ncu and `npm outdated --json` initially identified only SignalR 11 and Sass 2 as newer direct releases.
- A deep ncu check found no dependencies in the five API manifests. All direct dependencies already had declared versions.
- `npm outdated --all --json` exposed compatible lockfile updates that direct-only checks omit. `npm update --dry-run --ignore-scripts --json` previewed the resolution before applying it.
- `npm update` refreshed the compatible tree: 141 installed packages changed, 48 were added and 33 removed as dependency paths changed. Direct major versions were held in this phase. Azure SDK helpers, Babel packages, browser data, build helpers and other consumers moved within their declared ranges. Existing bounded security overrides were retained.
- Reviewed the native lifecycle scripts and retargeted the version-qualified approvals to `@parcel/watcher@2.6.0` and `esbuild@0.28.2`. The prior versions' approvals were replaced.
- `npm ls --all` passed, and full/production-only npm audits reported zero vulnerabilities before and after the updates.
- The baseline, compatible refresh and SignalR upgrade each passed `npm run build:ci`: formatting, lint, type checking, 204 tests in 37 files, coverage enforcement and production build. Coverage remained 88.33% lines, 72.51% branches and 81.34% functions.

## SignalR 11: upgrade recommended and applied separately

The previous review deferred this major pending external-hub verification. This pass closed that gap with the real client, configured public hub and application transport options. Version 10.0.11 first passed two negotiated connect/disconnect cycles and a forced WebSocket interruption followed by automatic reconnection. After installing version 11.0.0, the same checks passed. No chat messages, user identities or conversation invocations were sent; connection IDs/tokens were not printed.

The benefit is using the current supported client line, including the authentication-refresh API when a compatible server enables it. The app's configuration and chat behavior were unchanged. Risk is a major-version transport/browser regression; real negotiation/reconnection checks plus full application CI passed. No browser-driven live conversation was performed.

[Microsoft's client compatibility policy](https://learn.microsoft.com/en-us/aspnet/core/signalr/client-features?view=aspnetcore-11.0) supports connections between supported clients and servers and maps client support to the .NET lifecycle. [.NET 11 support](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) ends November 14, 2028. [SignalR 11 release notes](https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11?view=aspnetcore-11.0) describe authentication refresh; enabling that server feature was outside this upgrade.

## Sass 2: upgrade not recommended yet

Sass 1.109.0 is the newest compatible 1.x release. The latest Bootstrap remains 5.3.9, and its source SCSS calls legacy color functions removed by Sass 2. The separate [Sass-major PR #70](https://github.com/MakeBoldSolutions/BootstrapSpark/pull/70) already demonstrates the failure in Bootstrap `_functions.scss`: an undefined `red(...)` result reaches numeric comparison during color-contrast compilation.

Sass 2 modernizes language/API behavior, but adopting it here would require coordinated Bootstrap changes or a maintained compatibility layer. Adding such a layer solely to raise the package version would increase maintenance cost. No vendored Bootstrap changes, shims or weakened checks were introduced. Sass publishes no fixed support end date for the 1.x/2.x lines; this is not a claim of indefinite 1.x support. Reassess when Bootstrap provides compatible SCSS. Sources: [Sass 2 changes](https://github.com/sass/dart-sass/releases/tag/2.0.0), [Bootstrap Sass guidance](https://getbootstrap.com/docs/5.3/customize/sass/).

## Other deliberate constraints

TypeScript compilation remains at 7.1.2. The separate `typescript` alias supplies the TypeScript 6 API required by typescript-eslint's current `<6.1.0` peer range; replacing it would conflict with the supported tooling setup. The npm CLI remains exactly 12.2.0 under the repo constitution. Legacy transitive packages under the optional Azure emulator remain governed by their upstream consumers; they were not forced to incompatible major APIs.

After the refresh, direct `ncu` and `npm outdated` checks report only Sass 2. A second update dry run proposes no actual version changes. Four `npm outdated --all` reports require interpreting consumer constraints rather than forcing a higher number:

- `@types/glob@5.0.38` satisfies devcert's `^5.0.34`; the reported 8.x target comes from another consumer's wildcard and crosses that supported major range.
- `aria-query@5.3.0` is pinned exactly by `@testing-library/dom@10.4.2`; the looser jest-dom range does not override that pin.
- `shell-quote@1.12.0` is pinned exactly by `concurrently@10.1.0`; the emulator's older concurrently copy has a looser range.
- `typescript@6.0.2` is the latest `@typescript/typescript6` compatibility wrapper, not the compiler's installed API version. Its `@typescript/old` dependency is already TypeScript 6.0.3, and the native compiler is 7.1.2.

`npm explain`, the installed tree, registry metadata and lockfile consumer ranges were checked for these reports. No additional overrides were added to bypass the consumers' choices.
