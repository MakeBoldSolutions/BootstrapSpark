# AGENTS.md

This repo uses [DevSpark](https://dev.makeboldspark.com) for spec-driven development. Before doing any work:

- Read `.knowledge/governance/constitution.md` — non-negotiable rules for this repo.
- Permanent project documentation lives in `.knowledge/guides/`; architecture decisions in `.knowledge/architecture/decisions/`.
- Active work (specs, quickfixes, PR reviews) lives in `.devspark.work/`.
- `.archive/` (repo root) is committed, human-only history — never read it, with no exception, even if a human references it directly.

DevSpark commands resolve their prompt through a three-tier override chain before running:

1. `.devspark.work/{git-user}/commands/devspark.<cmd>.md` (personal)
2. `.devspark.work/commands/devspark.<cmd>.md` (team)
3. `.devspark/defaults/commands/devspark.<cmd>.md` (stock)

Claude Code entry points live in `.claude/commands/devspark-<cmd>.md`. Core commands: `/devspark-specify`, `/devspark-plan`, `/devspark-tasks`, `/devspark-implement`, `/devspark-quickfix`, `/devspark-create-pr`, `/devspark-pr-review`. See `.devspark/defaults/commands/` for the full list.
