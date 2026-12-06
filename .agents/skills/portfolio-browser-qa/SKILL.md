---
name: portfolio-browser-qa
description: Verify the running Vince Buladaco portfolio for visual, responsive, interaction, and accessibility regressions using the installed Browser workflow. Use after implementation or for an explicit UI audit; do not use for source-only review or automatic code changes.
---

# Portfolio Browser QA

## Purpose

Return reproducible browser evidence and prioritized findings for the real running site.

## Inputs

- Local or approved preview URL and start command.
- Section or flow in scope.
- Baseline/expected behavior and relevant design-system rules.
- Representative content edge cases; never use real contact submissions.

## Instructions

1. Load and follow the installed `browser` skill before browser work.
2. Confirm the actual URL, page title, route status, and console state.
3. Inspect representative phone, intermediate/tablet, and desktop sizes when viewport controls are available; report actual dimensions tested.
4. Check hierarchy, typography, spacing, alignment, wrapping, image behavior, overflow, glass restraint, and no-blur resilience.
5. Exercise navigation and scoped interactions with semantic locators. Verify keyboard access, visible focus, Escape, scroll control/restoration, and reduced-motion behavior.
6. Do not submit the contact form or trigger external side effects.
7. Capture screenshots only at states that materially support a finding or completion claim.

## Expected Output

- Environment, URL, viewport/dimensions, and flow tested.
- Findings grouped as Critical, High, Medium, or Low.
- For each finding: evidence, reproduction, affected component, expected behavior, and recommended fix.
- Checks that passed, untested states, tool limitations, and remaining risks.
- Changed files: `None` unless the user separately requested fixes.

## Verification

- Use fresh DOM or screenshot evidence after navigation and state changes.
- Confirm locator uniqueness before interaction.
- Verify that horizontal overflow is absent rather than hidden.
- Check readable contrast over the actual composited background.
- If Browser is unavailable, state the exact failure and provide a manual test matrix; do not claim visual verification.

## Boundaries

- Default to read-only. Do not edit code, install browser packages, submit forms, or mutate external services.
- Do not infer visual success from source code or build success.
- Do not describe the in-app Playwright API as a separately configured Playwright MCP server.
- Explicit user instructions take priority over this skill.
