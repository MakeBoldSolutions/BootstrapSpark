# Security policy and implementation

BootstrapSpark serves a React application with Azure Functions proxies in `api/`. It also connects to external content services and a SignalR chat hub. Deployment routing and headers live in `staticwebapp.config.json`; development proxies and CSP live in `vite.config.ts`.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/MakeBoldSolutions/BootstrapSpark/security/advisories/new), which is enabled for this repository. Include the affected component, reproduction steps, impact and any proposed remediation. Keep credentials and vulnerability details out of public issues. No guaranteed response or remediation deadline is established here.

## Content Security Policy

Read both configuration files before changing headers. The constitution requires production and development CSP to remain synchronized. The build copies `staticwebapp.config.json` into the prebuilt `docs/` artifact consumed by Azure.

The current policy allows external images, fonts, media, API connections, analytics scripts, YouTube frames and the SignalR hub. Its protocol-wide image/font/media sources, `http:` allowances, inline scripts and `unsafe-eval` are broad permissions. They are compatibility constraints in the current configuration, not proof of protection against XSS. Evaluate any tightening against the real application and both environments before deploying it.

`X-Frame-Options: DENY` controls whether another site can frame this application. CSP `frame-src` separately allows this application to embed YouTube; it is not configured as `none`. `X-Content-Type-Options: nosniff` is also configured.

After a header change, check home, projects, repositories, articles, themes, jokes, weather and chat in a browser. Verify external images, embedded video, development HMR, network failures and console CSP messages. Review the actual response headers after deployment.

## API and data boundaries

The Function handlers use origin allowlists when constructing their responses. The static host also declares wildcard CORS headers, so these handler lists are not a claim of deployment-wide origin enforcement. CORS is a browser response policy, not authentication.

RSS sources are restricted to an explicit list in `api/proxy-rss/index.js`. Other proxies use fixed upstream endpoints; the joke handler validates category input. Proxy fetches have abort timeouts. Review redirect handling and response-size limits separately when changing upstream behavior.

Client services validate supported data shapes with Zod and use fallback data where implemented. Chat sends messages to the external hub, and weather can send location information to its upstream service. Do not describe these integrations as entirely read-only or send secrets through them.

`src/config/env.ts` validates `VITE_SIGNALR_HUB_URL` and falls back to the default hub. Vite exposes `VITE_*` variables to browser code: they must contain public configuration, never secrets. Keep `.env`, credentials, tokens, database files and local Azure settings out of source control.

## Dependency maintenance

Run the full `npm audit` as well as `npm audit --omit=dev`; the latter alone omits build and development tooling. Use the committed lockfile and validate changes with `npm run build:ci`. [Dependency usage and compatibility constraints](NPM_DEPENDENCIES.md) explain the retained packages.

On January 2, 2027, the full and production-only npm audits reported zero known vulnerabilities after compatible updates and a version-scoped cleanup override for the Azure emulator. The starting lockfile had nine vulnerable packages (four high, five moderate). This is a point-in-time dependency result, not a claim that the application has no security defects. The emulator still brings deprecated transitive packages through `devcert` and `keytar`; resolving those requires an upstream emulator update or a reviewed replacement.

## GitHub scanning status

Checked January 2, 2027:

- Dependabot security updates are enabled; the starting default branch had 17 open alerts. npm results and GitHub alert counts measure different things and can update at different times.
- CodeQL default setup is `not-configured`; the code-scanning alerts API returns `no analysis found`. This is a missing analysis, not zero findings.
- Secret scanning and push protection are disabled. The API cannot supply a clean secret-scanning result while disabled.
- Private vulnerability reporting is enabled.

A local pattern scan is not a substitute for secret scanning or a full security review. Never print suspected credential values when reporting a location. Changes to repository security settings require the owner's approval.
