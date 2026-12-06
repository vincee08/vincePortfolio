# 15 — Production and Release Review

## Responsible agent

`release_git_reviewer`, with the primary agent owning any later approved commit, push, PR, or merge.

## Required skills

- `portfolio-release-gate`
- `portfolio-browser-qa`
- `browser`

## MCPs that may be used

Browser through `node_repl` for final production-mode verification. GitHub connector only if installed, authorized, and the user explicitly requests remote work.

## Inspect

Branch/upstream/remotes, status, staged and unstaged diffs, user-owned changes, line-ending churn, TypeScript, lint, build routes, production server, visual QA, accessibility/performance findings, oversized assets, metadata domain/social image, robots/sitemap, contact safety, and release notes.

## May modify

Nothing during review. The primary agent may later apply approved release fixes or Git actions as a separate step.

## Must not modify

Branches, staging area, commits, remotes, PRs, releases, source, dependencies, or user changes. Never merge without explicit approval.

## Verification

Run `git diff --check`, TypeScript, lint, clean production build, expected-route HTTP checks, and final Browser flows in production mode. Review the exact staged diff before any future commit.

## Required report

Return `READY`, `READY WITH NON-BLOCKING ISSUES`, or `NOT READY`; report changed files as `None`, proposed commit file list/exclusions, command results, browser evidence, blockers, remaining issues, and the exact approval-dependent next action.
