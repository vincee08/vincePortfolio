# 01 — Repository Audit

## Responsible agent

Primary agent, with read-only evidence from `performance_reviewer`, `accessibility_reviewer`, `visual_qa_engineer`, and `release_git_reviewer` only when their work can run independently.

## Required skills

- `portfolio-release-gate` for validation and Git evidence.
- `portfolio-browser-qa` plus `browser` only if the current app can run.

## MCPs that may be used

Browser through `node_repl` for read-only runtime evidence. No Context7, standalone Playwright, GitHub, or 21st is currently configured.

## Inspect

Read `AGENTS.md`, package/configuration files, repository structure, Git state, active import graph, routes, data, components, styles, fonts, assets and sizes, dependencies and actual usage, client boundaries, accessibility, responsive behavior, metadata/SEO, security, and performance. Read relevant bundled Next.js 16 docs.

## May modify

Only `docs/repository-audit.md` when the user asks to persist updated findings.

## Must not modify

Application code, dependencies, lockfiles, branches, staging area, remotes, portfolio claims, or existing user changes.

## Verification

Run TypeScript, lint, build, route/HTTP, `git diff --check`, and browser checks only as read-only diagnostics. Distinguish baseline failures and tool limitations from new issues.

## Required report

Report architecture, preserve/refactor/redesign decisions, dependency evidence, must-not-break behavior, commands/results, changed files (or `None`), and all remaining issues.
