# 13 — Accessibility Review

## Responsible agent

`accessibility_reviewer`.

## Required skills

- `portfolio-browser-qa`
- `browser`

## MCPs that may be used

Browser through `node_repl` for runtime semantics and keyboard evidence.

## Inspect

Landmarks, one-`h1` hierarchy, semantic controls, link purpose, keyboard order, focus visibility/containment/restoration, skip link, mobile navigation, dialogs/carousels, form labels/autocomplete/status, alt text, touch targets, contrast on composited glass/images, zoom/reflow, and reduced motion.

## May modify

Nothing. Findings-only unless the user requests implementation separately.

## Must not modify

Code, copy, dependencies, external services, test submissions, or Git state. Do not treat automated lint as complete WCAG proof.

## Verification

Use keyboard-only flows and DOM/accessible-name evidence. Test actual focus and Escape behavior, not just attributes. Record contrast method and distinguish confirmed, automated, manual, and untested findings.

## Required report

Report changed files as `None`; each issue needs severity, WCAG principle/criterion where useful, evidence, affected component, recommended fix, and implementation notes. Include passed checks and remaining/untested issues.
