# 03 — Header and Mobile Navigation

## Responsible agent

`senior_frontend_engineer`, using an approved brief from `ui_ux_designer`; review by `accessibility_reviewer` and `visual_qa_engineer`.

## Required skills

- `portfolio-section-delivery`
- `obsidian-glass-design`
- `portfolio-browser-qa` for reviewers

## MCPs that may be used

Browser through `node_repl`. No design/component MCP is required.

## Inspect

`Navbar.tsx`, page/layout landmarks, section IDs, global focus/scroll styles, current mobile focus loop, Escape behavior, scroll lock/restoration, active-section calculation, and relevant Next.js Link guidance.

## May modify

Header/navigation files and the smallest necessary shared navigation primitive or global token/style.

## Must not modify

Hero or other section layouts/copy, portfolio facts, routing beyond anchor behavior, dependencies, or unrelated components.

## Verification

Test mouse, touch-sized controls, full keyboard flow, focus containment/restoration, Escape, short mobile viewport, scroll lock, active location, reduced motion, direct hash navigation, and horizontal overflow at representative widths.

## Required report

Report changed files, preserved behavior, browser dimensions/evidence, accessibility results, baseline failures, and remaining issues.
