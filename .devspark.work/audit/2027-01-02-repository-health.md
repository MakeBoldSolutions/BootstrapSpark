# Repository health audit: January 2, 2027

## Scope and starting state

Latest `origin/main` was `fbe60d359632e64c6b752d83c6872d0f909df1dd`; the checkout was clean. Work started on `maintenance/repository-health-2027-01-02`. There were no open PRs or issues, additional remote branches, stashes or other registered worktrees. The immediate `C:/MAKEBOLD` directory contained no other BootstrapSpark-named working copy.

GitHub labels the repository Python, but the application is React/TypeScript. No language-statistics override was added. The dashboard's dependency and security snapshot was rechecked rather than treated as current evidence. All direct dependencies already declared versions; TypeScript's two aliases are intentional.

The baseline passed lint (explicitly excluding the human-only archive), type checking, 37 test files / 204 tests with coverage, and the production build. npm 12.2.0 and Node 26.7.0 were used. The full baseline npm audit found nine vulnerable packages: four high and five moderate. GitHub reported 17 open Dependabot alerts.

## Changes and verification

- Updated compatible direct packages, including React/DOM 19.3.1, Router 7.18.8, Zod 4.6.7, native TypeScript 7.1.2, the Azure emulator 2.1.0, and current lint/build tools.
- Refreshed vulnerable transitive packages, including node-forge, axios, ws, parse5, semver, glob and minimatch. Full and production-only npm audits report zero known vulnerabilities.
- Scoped the Azure emulator's rimraf 5 dependency to the existing root rimraf 6.1.7. Version qualification preserves devcert's older API dependency. Rimraf 6 drops Node versions below 20; this project requires 26. The emulator references its direct rimraf dependency only in its own development scripts. Clean installation, dependency-tree validation, full CI and a local emulator startup/routes/assets smoke check pass.
- Added upper compatibility bounds to inherited cookie/tmp/esbuild/adm-zip overrides. Validation demonstrated that unconstrained cookie resolution could select Cookie 2 and fail React Router's `parse` import. No assertions or coverage thresholds were weakened.
- Regenerated the RSS Function lockfile to match its dependency-free manifest; stale node-fetch entries were removed. No source files were deleted.
- Upgraded jest-dom and jsdom separately, each with type checking and the existing coverage suite before its own commit.
- Added full npm audit and formatting to `build:ci`; tag-driven release builds now use that same command. Added weekly Dependabot proposals for npm and Actions, grouping only compatible npm updates. Kept npm 12.2.0 fixed as required by the constitution, and prevented ncu from silently changing that engine contract.
- Normalized formatting under the existing LF policy. Prettier excludes compiler-generated CSS; ESLint excludes the human-only archive. Neither is application source or a test exclusion.
- Replaced the duplicated README with current setup, commands, deployment, environment, maintenance and contribution information. Removed claims of active dual hosting, PR previews and certified accessibility. All 12 relative README links exist; the live HTTPS URL returned 200.
- Corrected security documentation, including the real private-reporting link, broad CSP permissions, framing versus embedding, CORS scope and chat/location data sent upstream. Security headers themselves were unchanged.

Final local coverage: 88.33% lines, 72.51% branches, 81.34% functions; all 204 tests pass. The local Azure emulator returned 200 for `/`, `/about`, `/projects`, `/repositories`, `/articles` and `/themes`, plus all eight JS/CSS entry assets. These HTTP checks do not prove browser rendering or live API behavior. Generated CSS and sitemap changes were restored rather than committed as unrelated build artifacts.

## Major-version decisions

| Upgrade | Recommendation | Benefit and risk | Support end date |
| --- | --- | --- | --- |
| jest-dom 7 to 8 | Yes; completed separately | Explicit Vitest 5 support; drops support for older Vitest, which this repo does not use. Existing matcher tests and types pass. | No fixed date published by upstream. |
| jsdom 30 to 31 | Yes; completed separately | Better CSS/cascade and browser parsing fidelity; changed computed styles, timing and optional canvas backend. No canvas backend installed; existing tests pass unchanged. | No fixed date published by upstream. |
| SignalR 10 to 11 | No for this change | Adds authentication refresh requiring corresponding hub support; unused here. External hub compatibility and reconnect behavior are unverified. Retain the supported 10.x client. | Framework 10 LTS and 11 STS both list November 14, 2028; no separate npm-client retirement date verified. |
| Sass 1 to 2 | No for this change | Current language/API cleanup removes color functions used in Bootstrap 5.3 `_functions.scss`; would require coordinated upstream SCSS migration. Kept latest 1.x, 1.109.0. | No fixed date published for these Dart Sass lines; this is not a promise of indefinite 1.x maintenance. |
| TypeScript compatibility alias 6 to 7 | No for the API alias | Native CLI compiler is already updated to 7.1.2. Replacing the `typescript` API alias conflicts with typescript-eslint's supported `<6.1.0` range and its documented side-by-side setup. | No fixed date published for the compatibility package. |
| Scoped rimraf 5 to 6 | Yes; completed separately from direct minor updates | Removes a vulnerable obsolete glob chain; Node <20 support is dropped, which does not affect this repo's Node 26 contract. No broad override of rimraf 2 was applied. | No fixed date published by upstream. |
| Node 26 to 27 | No | Node 26 is active LTS; 27 is currently in its alpha phase. No production-support benefit from moving this app now. | Node 26: April 30, 2029. |

Sources: [Node schedule](https://github.com/nodejs/Release), [React versions](https://react.dev/versions), [jest-dom 8](https://github.com/testing-library/jest-dom/releases/tag/v8.0.0), [jsdom 31](https://github.com/jsdom/jsdom/releases/tag/v31.0.0), [Sass 2](https://github.com/sass/dart-sass/releases/tag/2.0.0), [TypeScript tooling support](https://typescript-eslint.io/users/dependency-versions/), [SignalR 11 features](https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11?view=aspnetcore-11.0), [.NET lifecycle](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core), [rimraf changelog](https://github.com/isaacs/rimraf/blob/v6.0.0/CHANGELOG.md).

## Owner decisions: commands prepared, not executed

Secret scanning and push protection are disabled. CodeQL default setup is `not-configured`, and its alerts endpoint returns `no analysis found`. Neither result means zero findings. Private vulnerability reporting is already enabled. The CLI also reported the missing `admin:repo_hook` scope for security administration.

After approval, from the repository root, authenticate with the required scope if necessary and apply the prepared payloads:

```powershell
gh auth refresh --hostname github.com --scopes admin:repo_hook
gh api --method PATCH repos/MakeBoldSolutions/BootstrapSpark --input .devspark.work/audit/2027-01-02-secret-scanning.json
gh api --method PATCH repos/MakeBoldSolutions/BootstrapSpark/code-scanning/default-setup --input .devspark.work/audit/2027-01-02-codeql.json
```

The JSON payloads only enable secret scanning/push protection and CodeQL for JavaScript/TypeScript and Actions. CodeQL can consume Actions minutes. The API's [repository settings](https://docs.github.com/en/rest/repos/repos#update-a-repository) and [code scanning](https://docs.github.com/en/rest/code-scanning/code-scanning#update-a-code-scanning-default-setup-configuration) document these fields.

Three old scratch artifacts remain tracked: `test_output.txt`, `pr_body.txt`, `pr_title.txt`. The first is a committed test log; no database or credential files were found by the filename checks. Their removal requires the owner's approval under this task's deletion rule:

```powershell
git rm -- test_output.txt pr_body.txt pr_title.txt
```

No manual deployment or repository setting change was performed as part of local validation. The existing main-branch CI workflow deploys automatically after a push; its result must be checked after the authorized push.

## Limits and remaining work

The tracked-tree pattern scan found no private-key blocks, GitHub/AWS token patterns or matching hardcoded credential assignments outside the human-only archive and installed framework payload. Public portfolio data is intentional application content. This was not an exhaustive scanner or a full Git-history audit. The archive was never read. Unrelated clones elsewhere on the machine were not searched.

No browser visual/accessibility audit, live SignalR conversation, weather API contract test, Azure Functions-host integration test or penetration test was performed. GitHub secret and code scanning have not run. Existing emulator deprecation warnings remain in upstream devcert/keytar dependencies; forcing their old callback APIs to modern major dependencies would be unsafe. A reviewed upstream emulator update or replacement is needed to retire them.

GitHub Pages is enabled at the repository-settings level, but no Pages workflow is present. Whether to retain that alternative hosting setting is an owner choice; no hosting settings were changed to affect a dashboard score.
