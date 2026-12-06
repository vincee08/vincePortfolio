---
name: portfolio-section-delivery
description: Implement one approved redesign phase in the existing Vince Buladaco Next.js portfolio. Use when the user asks to build or refactor a named section; do not use for setup-only work, broad rewrites, reviews without changes, or deployment.
---

# Portfolio Section Delivery

## Purpose

Deliver the smallest coherent, production-quality implementation of one approved portfolio section while preserving verified content and unrelated user work.

## Inputs

- The matching prompt in `docs/prompts/` and exact section scope.
- Any approved UI/UX decision brief.
- Current branch/status/diff and the current section, data, shared primitives, and styles.
- `AGENTS.md`, `docs/design-system.md`, and relevant bundled Next.js 16 documentation.

## Instructions

1. Inspect the current execution path and record the baseline behavior and checks.
2. Separate static content from the smallest interactive client boundary.
3. Reuse centralized portfolio data, existing dependencies, and shared patterns.
4. Implement only the approved section and necessary shared primitives. Explain any cross-cutting change.
5. Preserve anchor IDs, meaningful content, interaction contracts, and unrelated dirty-worktree changes.
6. Apply responsive, keyboard, focus, reduced-motion, image, and performance requirements during implementation.
7. Run targeted checks, then verify the actual running section through the installed Browser workflow when operational.

## Expected Output

- Outcome and architectural decisions.
- Complete changed-file list with why each file changed.
- TypeScript, lint, build, browser, responsive, and accessibility verification performed.
- Before/after behavior and any baseline failures.
- Remaining issues, owner decisions, and recommended next prompt.

## Verification

- `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass or pre-existing failures are clearly separated.
- The intended route renders in development and production mode.
- No horizontal overflow or essential content loss occurs at tested widths.
- Keyboard, focus, reduced motion, images, and client/server boundaries match `AGENTS.md`.
- The section works without backdrop blur and without animation.

## Boundaries

- Do not redesign adjacent sections, remove experimental components, alter portfolio claims, or add dependencies without explicit approval.
- Do not commit, push, open a pull request, or merge.
- Do not call a visual change complete without browser evidence when the Browser workflow is available.
- Explicit user instructions take priority over this skill.
