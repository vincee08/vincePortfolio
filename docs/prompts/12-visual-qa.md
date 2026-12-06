# 12 — Visual QA

## Responsible agent

`visual_qa_engineer`.

## Required skills

- `portfolio-browser-qa`
- Installed `browser`

## MCPs that may be used

Browser through the configured `node_repl` MCP. Do not claim standalone Playwright MCP.

## Inspect

The actual running development or production target: route status, desktop/tablet/phone composition, short viewports, hierarchy, typography, spacing, alignment, image crops, wrapping, overflow, navigation, controls, forms without submission, glass/blur, hover/focus/active states, reduced motion, and console errors.

## May modify

Nothing. This is a read-only review unless the user issues a separate fix request.

## Must not modify

Source, styles, dependencies, test data, external forms, screenshots as golden baselines, or Git state.

## Verification

Record actual URL and dimensions tested. Use DOM evidence after state changes and screenshots for material visual claims. Verify overflow is absent rather than masked. If Browser fails, document the exact error and manual matrix.

## Required report

Report changed files as `None`, findings by severity with reproduction/evidence and affected component, passed checks, untested states, and all remaining issues.
