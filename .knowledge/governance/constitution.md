# BootstrapSpark Constitution

## Core Principles

### I. Type Safety (MANDATORY)

**All code must use TypeScript with strict mode enabled.**

- TypeScript `strict: true` MUST be enforced in tsconfig.json
- All React components SHOULD use `React.FC` or explicit typing
- Interfaces and type definitions MUST be used for all data structures
- No `any` types except with explicit justification and comment

**Rationale**: Type safety prevents runtime errors, improves IDE support, and makes refactoring safer.

---

### II. Code Quality & Linting (MANDATORY)

**ESLint and Prettier must be configured and passing for all code.**

- ESLint with typescript-eslint, react-hooks, react-refresh plugins MUST be configured
- All code MUST pass `npm run lint` without errors
- Linting rules MUST include React best practices (hooks, refresh)
- Prettier MUST be configured for consistent code formatting

**Rationale**: Automated linting catches bugs early and enforces consistent code style.

---

### III. Testing (MANDATORY - NON-NEGOTIABLE)

**All new code must have automated tests with enforced coverage thresholds.**

- Vitest MUST be configured as the test runner
- All new features MUST have corresponding tests before merge
- Services and business logic MUST have unit tests
- Components SHOULD have component tests
- Minimum coverage thresholds MUST be enforced in CI:
  - 70% branch coverage
  - 70% line coverage
  - 75% function coverage
- Coverage reports MUST be generated on every CI run

**Rationale**: Testing prevents regressions and enables confident refactoring.

---

### IV. Documentation (MANDATORY)

**All exported code must be documented with JSDoc comments. All documentation must match current code state.**

**Code Documentation:**

- All exported functions MUST have JSDoc comments explaining purpose, parameters, and return values
- All exported components MUST have JSDoc comments describing props and behavior
- All exported types/interfaces SHOULD have documentation
- Complex logic SHOULD have inline comments explaining rationale (why, not what)

**Markdown Documentation Standards:**

- Documentation that is out of sync with code is worse than no documentation ("less is more")
- ALL documentation MUST reflect the CURRENT state of the codebase
- Documentation referencing future features, TODOs, or completed specs MUST be removed or archived
- When code changes, update or delete affected documentation in the SAME commit

**Forbidden in Production Code:**

- NO `// TODO:` comments in code (use GitHub Issues instead)
- NO `// FIXME:` comments (fix it or create an issue)
- NO `// SPEC:` or planning comments in code files
- NO implementation strategy comments (belongs in specs during development, archived after merge)

**File Organization (DevSpark layout):**

- Root-level .md files: only `README.md`, `CHANGELOG.md`, `CLAUDE.md`, and `AGENTS.md` are allowed
- Current project knowledge and permanent guides: `.knowledge/` (guides in `.knowledge/guides/`,
  governance in `.knowledge/governance/`, architecture decisions in `.knowledge/architecture/decisions/`)
- Active work products (specs, quickfixes, PR reviews): `.devspark.work/`
- Completed work products: `.archive/YYYY-MM-DD/` (human-only history; agents never read it)
- `.devspark/` is the installed DevSpark framework payload — never hand-edit it; customize via
  `.devspark.work/commands/` (team) or `.devspark.work/{git-user}/commands/` (personal)

**Rationale**: Good documentation enables collaboration, but outdated documentation misleads developers and creates technical debt. TODO comments in code become invisible technical debt; GitHub Issues provide transparency and tracking.

---

### V. Component Architecture (MANDATORY)

**Clear separation of concerns with defined project structure.**

- Component-based architecture MUST be maintained:
  - `/components` - React components
  - `/services` - API and data services
  - `/contexts` - React context providers
  - `/hooks` - Custom React hooks
  - `/utils` - Pure utility functions
  - `/models` - Type definitions and data models
- Components MUST be single-responsibility focused
- Services MUST handle all external API calls
- Contexts SHOULD be used for global state (theme, SEO)

**Rationale**: Clear architectural boundaries improve maintainability and testability.

---

### VI. Error Handling & Resilience (MANDATORY)

**All code must handle errors gracefully without crashing the application.**

- React Error Boundaries MUST be implemented for component error isolation
- All async operations MUST use try-catch blocks
- API failures MUST fall back gracefully (cache, local data, user notification)
- Error messages MUST be user-friendly and actionable

**Rationale**: Graceful degradation keeps the application usable when external services fail.

---

### VII. Logging & Observability (MANDATORY)

**Production code must not contain debug console statements.**

- Console statements MAY be used during development
- All console statements MUST be stripped in production builds (`@rollup/plugin-strip` in `vite.config.ts`)
- Critical errors SHOULD be logged to an error tracking service

**Rationale**: Clean production logs improve performance and prevent information leakage.

---

### VIII. Input Validation & Security (MANDATORY)

**All external data must be validated at runtime.**

- Zod MUST be used for runtime validation of API responses
- User input MUST be validated before processing
- Environment variables MUST be validated at startup
- CSP configuration MUST be synchronized between `staticwebapp.config.json` (production) and
  `vite.config.ts` (development) — read `.knowledge/guides/SECURITY.md` before changing headers
- Security headers (CSP, X-Frame-Options, X-Content-Type-Options) MUST be configured

**Rationale**: Runtime validation prevents security vulnerabilities and data corruption.

---

### IX. Styling Standards (MANDATORY)

**Consistent styling approach across the application.**

- Bootstrap 5 MUST be used for the component library
- SCSS MUST be used for global styles and theming
- Theme switching (dark/light) MUST be supported via ThemeContext
- Responsive design MUST follow a mobile-first approach
- Accessibility (WCAG 2.1 AA) SHOULD be maintained

**Rationale**: Consistent styling improves user experience and maintainability.

---

### X. Code Quality Gates (MANDATORY)

**Pre-commit hooks and CI checks must enforce quality standards.**

- Pre-commit hooks MUST be configured with Husky + lint-staged, running ESLint, Prettier, and
  TypeScript type-check on staged files
- CI MUST run linting, type checking, tests with coverage, and build verification
- Failed quality checks MUST block commits and merges

**Rationale**: Automated quality gates prevent broken code from entering the repository.

---

## Technology Stack

- **Language**: TypeScript (strict)
- **Framework**: React with React Router; state via React Context
- **Build**: Vite; npm as package manager
- **Styling**: Bootstrap 5 + Sass/SCSS
- **Validation**: Zod
- **Testing**: Vitest + Testing Library
- **Hosting**: Azure Static Web Apps

## Additional Standards

### Performance

- Bundle size SHOULD be monitored with `npm run build:analyze` (writes `reports/bundle-analysis.html`)
- Code splitting SHOULD be used for route-based lazy loading
- Images MUST use the cache-busting strategy in `imageUtils.ts`
- Asset optimization SHOULD be automated in the build pipeline

### SEO & Metadata

- Dynamic meta tags MUST be configured per page via `SEOContext`
- Sitemap and `robots.txt` MUST be generated during build
- Open Graph tags SHOULD be included; JSON-LD structured data where appropriate

### Deployment

- Azure Static Web Apps is the primary deployment target
- Build output directory MUST be `/docs` — Vite `outDir: "docs"` writes the static artifact, and
  Azure Static Web Apps uploads that prebuilt directory
- CI and deployment use Node.js `>=26.0.0` and npm `12.2.0`
- `npm run build` and `npm run build:deploy` MUST NOT refresh remote data; use `npm run sync:data`
  explicitly when remote-backed snapshots should be refreshed
- A `.nojekyll` file is written to `docs/` during build
- `npm run clean` removes `/docs` before each build — never commit build artifacts to `/docs` manually
- CSP configuration MUST be synchronized across environments
- Version tracking via `__BUILD_DATE__` injection; the service worker clears on version changes

## Governance

### Constitution Authority

- This Constitution supersedes informal practices and verbal agreements
- All code reviews MUST verify compliance with Constitution principles
- Any principle violation MUST be justified in the PR description

### Amendment Process

- Constitution amendments require:
  1. Documented rationale for the change
  2. Review and approval by project maintainers
  3. Migration plan for existing code if applicable
  4. Version bump following semantic versioning
- Use `/devspark-evolve-constitution` to propose amendments based on findings

### Versioning

- **MAJOR**: Backward-incompatible governance changes or principle removals/redefinitions
- **MINOR**: New principles added or materially expanded guidance
- **PATCH**: Clarifications, wording fixes, non-semantic refinements

### Enforcement

- Code that violates MUST principles MUST NOT be merged
- Code that violates SHOULD principles REQUIRES justification in the PR
- Pre-commit hooks and CI pipelines enforce automated checks; manual review covers the rest
- `/devspark-pr-review` performs constitution-aware PR reviews
- PRs with root-level .md files other than those allowed in Principle IV MUST be rejected
- PRs with out-of-sync documentation MUST be rejected
- Code with TODO/FIXME comments MUST be rejected (create a GitHub Issue instead)
- Completed specs in `.devspark.work/specs/` MUST be archived after feature merge

---

**Version**: 1.2.0 | **Ratified**: 2026-03-01 | **Last Amended**: 2026-12-05
