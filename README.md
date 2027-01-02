# BootstrapSpark

[Live site](https://bootstrap.makeboldspark.com/) · [Build status](https://github.com/MakeBoldSolutions/BootstrapSpark/actions) · [Report a bug](https://github.com/MakeBoldSolutions/BootstrapSpark/issues)

BootstrapSpark is a React and TypeScript portfolio and Bootstrap component demonstration by [Mark Hazleton](https://markhazleton.com), part of the [Make Bold Spark](https://makeboldspark.com) family. It includes project and repository showcases, articles, selectable Bootstrap themes, weather maps, and chat through an external SignalR hub.

The application uses React 19, React Router, Bootstrap 5, SCSS, Zod and Vite. Azure Static Web Apps hosts the generated site and the proxy Functions in `api/`. Exact dependency ranges and installed versions are recorded in [package.json](package.json) and [package-lock.json](package-lock.json).

## Run locally

Use **Node.js 26 or newer and npm 12.2.0**. The package manager version is an exact requirement enforced by `.npmrc`; `.nvmrc` and `.node-version` select Node 26.0.0.

```sh
git clone https://github.com/MakeBoldSolutions/BootstrapSpark.git
cd BootstrapSpark
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). `npm start` compiles SCSS before starting Vite and the Sass watcher. Once CSS exists, `npm run dev` starts the same watchers without the initial clean/compile step. Installation also packages Bootswatch themes locally.

The normal development server proxies `/api/*` requests to their configured upstream services. `npm run dev:swa` optionally starts the Azure emulator. External weather, content and chat services still need network access and can fail independently of this application.

No client API key is required for the default configuration. The optional `VITE_SIGNALR_HUB_URL` overrides the public chat hub URL; [environment validation](src/config/env.ts) supplies a fallback for missing or invalid values. Vite includes `VITE_*` values in browser code, so never use them for secrets.

## Validate and build

```sh
npm run build:ci
npm run preview
```

The CI command audits dependencies, checks formatting, lints, checks types, runs Vitest with coverage, and builds the production site. Preview serves the resulting `docs/` directory at the URL printed by Vite. Coverage thresholds are 70% lines/branches and 75% functions. Tests include unit, contract and integration suites; they do not establish full accessibility compliance or live upstream availability.

| Command                 | Purpose                                                  |
| ----------------------- | -------------------------------------------------------- |
| `npm start`             | Compile styles and start development watchers            |
| `npm run dev`           | Start Vite and Sass watchers                             |
| `npm run build`         | Build the production `docs/` artifact                    |
| `npm run preview`       | Serve an existing production build                       |
| `npm run build:ci`      | Run all CI quality gates and the deployment build        |
| `npm run lint`          | Run ESLint                                               |
| `npm run type-check`    | Check with the native TypeScript compiler                |
| `npm test`              | Run Vitest in watch mode                                 |
| `npm run test:coverage` | Run tests once with enforced coverage                    |
| `npm run format:check`  | Check formatting                                         |
| `npm run format`        | Apply Prettier formatting                                |
| `npm run build:analyze` | Build and write `reports/bundle-analysis.html`           |
| `npm run sync:data`     | Explicitly refresh remote repository data into `.build/` |
| `npm run clean`         | Remove generated build output and Vite cache             |

Builds use committed repository fallback data and do not refresh remote snapshots. Generated `docs/` output is ignored by Git. SCSS compilation and SEO generation also rewrite generated CSS and sitemap files in the source tree; review generated changes before staging them.

## Project layout

```text
src/
  components/       Pages, Bootstrap demonstrations and UI
  contexts/         Theme and SEO providers
  hooks/            React hooks
  models/           Data types and runtime schemas
  services/         API access, caching and fallbacks
  scss/             Styles and theme overrides
  data/             Committed content and fallback snapshots
  utils/            Shared utilities and SEO generation
api/                Azure Functions proxies
scripts/            Data, theme and build tooling
tests/              Unit, contract and integration tests
.knowledge/         Current guides, governance and architecture decisions
.devspark.work/     Active development and audit records
```

## Deployment and releases

[CI](.github/workflows/azure-static-web-apps-gentle-smoke-063be0b10.yml) validates pull requests. A push to `main` builds with Node 26 and npm 12.2.0, then uploads the prebuilt `docs/` artifact and `api/` source to Azure Static Web Apps. Pull requests do not currently create preview deployments. See the [deployment guide](.knowledge/guides/DEPLOYMENT.md).

There is no GitHub Pages deployment workflow in this repository. The current Vite base path is `/` for the Azure custom domain; an alternative host needs its own artifact workflow and routing configuration. Do not commit generated build output to enable it.

The [release workflow](.github/workflows/github-release.yml) runs on `v*.*.*` tags. Commit matching `.knowledge/releases/vX.Y.Z/release-notes.md` documentation before tagging. It builds and packages the site with the release documentation and a checksum, then publishes a GitHub Release.

## Maintenance and security

Dependabot proposes weekly npm and GitHub Actions updates. Compatible npm updates are grouped; major updates remain separate for review. Security updates are enabled independently of that schedule. Run `npm audit`, `npm outdated` and `npm run update:check` when maintaining dependencies, then validate the final lockfile with a clean `npm ci` and `npm run build:ci`.

[Dependency documentation](.knowledge/guides/NPM_DEPENDENCIES.md) explains package usage, the TypeScript 7 compiler/TypeScript 6 API aliases, and deferred major upgrades. The native compiler runs through its explicit package path so npm binary ordering cannot choose the compatibility compiler.

Read the [security guide](.knowledge/guides/SECURITY.md) before changing CSP or proxy behavior. Development and production CSP must stay synchronized. The current policy has broad compatibility allowances; it is not a security certification. Report vulnerabilities through [private vulnerability reporting](https://github.com/MakeBoldSolutions/BootstrapSpark/security/advisories/new), and keep sensitive details out of public issues.

## Contributing

Read [AGENTS.md](AGENTS.md), the [constitution](.knowledge/governance/constitution.md) and the [contribution guide](.knowledge/guides/CONTRIBUTING.md). Use a branch for changes and run `npm run build:ci` before submitting a pull request. Husky runs ESLint, Prettier and type checking at commit time.

Permanent guides live in `.knowledge/guides/`; architecture decisions in `.knowledge/architecture/decisions/`; active work in `.devspark.work/`. The root `.archive/` is human-only history and must not be read by agents. DevSpark's installed `.devspark/` payload is managed by the framework rather than edited by hand.

Licensed under [MIT](LICENSE).
