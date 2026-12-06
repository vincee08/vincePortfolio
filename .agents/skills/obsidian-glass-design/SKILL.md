---
name: obsidian-glass-design
description: Define or review visual direction for a Vince Buladaco portfolio section using the repository's Obsidian Glass system. Use for hierarchy, typography, spacing, composition, responsive behavior, or restrained glass decisions; do not use for implementation or generic unrelated UI.
---

# Obsidian Glass Design

## Purpose

Produce an implementation-ready design decision brief that makes portfolio content and credibility clearer with minimal effects.

## Inputs

- The section or interaction being designed.
- Its purpose, audience action, and current implementation or screenshot.
- Relevant verified content from `src/data/portfolio.ts`.
- `AGENTS.md` and `docs/design-system.md`.

If essential content or a claim is unverified, label it as an owner decision instead of inventing a replacement.

## Instructions

1. Identify the section's single primary message and action.
2. Map reading order, heading hierarchy, copy measure, media priority, and responsive reflow.
3. Reuse documented tokens and patterns. Explain any proposed token addition.
4. Use glass only where it separates a floating, selected, or supporting layer. Keep the base composition readable with `backdrop-filter: none`.
5. Specify keyboard, focus, touch, reduced-motion, and long-content behavior for interactive proposals.
6. Prefer removing decoration or duplicate surfaces before adding new elements.

## Expected Output

- Purpose and primary visitor action.
- Desktop and mobile composition.
- Type, spacing, color, surface, and motion decisions mapped to design tokens.
- Interaction and accessibility states.
- Glass justification and no-blur fallback.
- Open content/owner decisions and implementation risks.

## Verification

- Reading order is obvious without motion.
- Body copy remains readable and all controls have visible focus.
- No essential information is hover-only, carousel-only, or hidden on mobile.
- Contrast targets WCAG 2.2 AA on the composited surface.
- Removing blur preserves hierarchy, boundaries, and legibility.
- The proposal uses one restrained accent system and avoids unnecessary cards, glow, and gradients.

## Boundaries

- Do not edit application code, install dependencies, generate assets, or modify architecture unless the user explicitly expands the task.
- Do not alter facts, metrics, testimonials, dates, client names, or contact information.
- Do not apply glass to every card, section, button, paragraph, or component.
- Explicit user instructions take priority over this skill.
