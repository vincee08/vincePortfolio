---
name: portfolio-release-gate
description: Assess the Vince Buladaco portfolio branch for milestone or production readiness across Git safety, validation, accessibility, performance, SEO, and browser evidence. Use for explicit pre-commit, pre-push, PR, or release review; do not use to perform remote release actions automatically.
---

# Portfolio Release Gate

## Purpose

Issue an evidence-backed release decision without mixing unrelated changes or taking unapproved Git/GitHub actions.

## Inputs

- Target branch, base branch, and milestone or release scope.
- Current status, unstaged/staged diffs, and prior validation reports.
- Expected route(s), production URL if applicable, and known baseline issues.

## Instructions

1. Inspect branch, upstream, remotes, status, diff summary, and full relevant diff.
2. Separate pre-existing user changes from the requested scope.
3. Run `git diff --check`, TypeScript, lint, and production build checks.
4. Confirm expected routes are present in build output and production-mode HTTP checks.
5. Require browser evidence for final visual, keyboard, responsive, and interaction claims when Browser is operational.
6. Review client boundaries, image weight/loading, fonts, motion/blur, metadata assets/domain, and unresolved WCAG findings.
7. Produce a blocking/non-blocking decision and a safe proposed commit scope; do not stage it.

## Expected Output

- `READY`, `READY WITH NON-BLOCKING ISSUES`, or `NOT READY`.
- Branch and worktree safety summary.
- Validation table with commands, results, and evidence.
- Blocking issues, non-blocking issues, and unverified assumptions.
- Exact files appropriate for a proposed commit and files that must remain excluded.
- Remaining release steps and approvals required.

## Verification

- No failing check may be reported as passing.
- The final route, social image, canonical/domain, contact behavior, and oversized assets are explicitly checked.
- The staged diff is reviewed before any later commit.
- Remote state is verified with GitHub tooling only when installed, authorized, and requested.

## Boundaries

- Do not delete, stage, commit, push, open a PR, merge, force-push, switch branches, or install integrations without explicit user instruction.
- Do not remove dependencies or files merely because they appear unused in a single scan.
- Do not include unrelated dirty-worktree changes in a proposed release.
- Explicit user instructions take priority over this skill.
