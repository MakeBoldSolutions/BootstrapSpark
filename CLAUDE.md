# Project Guide

## DevSpark Commands

This project uses DevSpark for spec-driven development. Available slash commands:

- `/devspark-specify` — Define requirements and user stories
- `/devspark-plan` — Create implementation plan
- `/devspark-tasks` — Break plan into actionable tasks
- `/devspark-implement` — Execute tasks
- `/devspark-create-pr` — Draft or update a pull request
- `/devspark-pr-review` — Constitution-based PR review
- `/devspark-quickfix` — Lightweight bug fix workflow

See `.devspark/defaults/commands/` for the full list.

## Constitution

Read `.knowledge/governance/constitution.md` before making changes — it defines the project's non-negotiable principles.

## Repository Layout

- `.knowledge/` — current project knowledge: guides (`.knowledge/guides/`), governance (`.knowledge/governance/`), architecture decisions (`.knowledge/architecture/decisions/`), branding (`.knowledge/reference/branding/`), release notes (`.knowledge/releases/`)
- `.devspark.work/` — active DevSpark work products (specs, quickfixes, PR reviews)
- `.devspark/` — installed DevSpark framework payload; do not hand-edit
- `.archive/` — committed, human-only history; never read it
