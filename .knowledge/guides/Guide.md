# Documentation Guide

This is the living orientation document for the project's documentation surface. It reflects the **current** state of the repository.

---

## Directory Map

The project uses [DevSpark](https://dev.makeboldspark.com) for spec-driven development. Current layout:

```text
.knowledge/
├── architecture/decisions/         ← Architecture decision records, keyed by topic
├── governance/
│   └── constitution.md             ← Project constitution (non-negotiable principles)
├── guides/                         ← This file plus ARCHITECTURE.md, API_DEPENDENCIES.md,
│                                      BUILD_SYSTEM.md, CACHE_BUSTING.md, CHANGELOG.md,
│                                      CONTRIBUTING.md, DEPLOYMENT.md, NPM_DEPENDENCIES.md,
│                                      PROMPTSPARK_CHAT.md, SECURITY.md
├── reference/branding/             ← Make Bold Spark brand guide, tokens, and assets
└── releases/                       ← Versioned release notes (see Release Archives below)

.devspark.work/                     ← Active work products: specs, quickfixes, PR reviews
.devspark/                          ← Installed DevSpark framework payload (do not hand-edit)
.archive/                           ← Repo root. Completed specs and historical records.
                                       Human-readable only — never read by an agent.
```

---

## Key Files

[NPM dependency usage](NPM_DEPENDENCIES.md) records packages, usage, and compatibility constraints.

| File                                    | Purpose                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| `.knowledge/governance/constitution.md` | Non-negotiable project principles. Read before making any changes.                    |
| `ARCHITECTURE.md`                       | System architecture, component structure, service data flow, styling approach         |
| `API_DEPENDENCIES.md`                   | External APIs used, their contracts, and fallback behaviour                           |
| `BUILD_SYSTEM.md`                       | Build, lint, test, and CI command contract                                            |
| `CACHE_BUSTING.md`                      | Cache invalidation strategy: build-date-based in prod, timestamp-based in dev         |
| `CHANGELOG.md`                          | Release history following Keep a Changelog / SemVer                                   |
| `CONTRIBUTING.md`                       | How to contribute, testing strategy, PR requirements                                  |
| `DEPLOYMENT.md`                         | Deployment and release guide for Azure Static Web Apps and tag-driven GitHub Releases |
| `SECURITY.md`                           | CSP policy, justified allowlist, intentional permissiveness rationale                 |
| `PROMPTSPARK_CHAT.md`                   | SignalR-based real-time chat with AI personalities                                    |

---

## How to Use DevSpark Commands

DevSpark commands are typed as slash commands in Claude Code (for example `/devspark-specify`). Each resolves its prompt through a three-tier override chain: `.devspark.work/{git-user}/commands/` (personal) → `.devspark.work/commands/` (team) → `.devspark/defaults/commands/` (stock). Use `/devspark-personalize <command>` to create a personal override.

| Workflow                      | Command                                                  |
| ----------------------------- | -------------------------------------------------------- |
| Requirements → plan → tasks   | `/devspark-specify`, `/devspark-plan`, `/devspark-tasks` |
| Implementation                | `/devspark-implement`                                    |
| Small bug fixes               | `/devspark-quickfix`                                     |
| Pull requests                 | `/devspark-create-pr`, `/devspark-pr-review`             |
| Site and documentation audits | `/devspark-site-audit`                                   |
| Releases                      | `/devspark-release`                                      |
| Constitution changes          | `/devspark-evolve-constitution`                          |

The full list lives in `.devspark/defaults/commands/`.

### Release Automation

The tag-driven GitHub Release flow (`.github/workflows/github-release.yml`) reads release notes from `.knowledge/releases/vX.Y.Z/release-notes.md` and `.knowledge/guides/CHANGELOG.md`. Write or generate the release notes into that folder before tagging.

---

## Constitution Location

**`.knowledge/governance/constitution.md`** — The project constitution defines non-negotiable principles covering type safety, code quality, testing, documentation standards, component architecture, error handling, logging, security, styling, and deployment. All code reviews must verify compliance.

---

## Release Archives

Versioned release artifacts live under `.knowledge/releases/vX.Y.Z/`. Release folders contain published release notes and metrics. Active feature specs live in `.devspark.work/specs/`; completed work products are archived to `.archive/`.
