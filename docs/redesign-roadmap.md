# Obsidian Glass Redesign Roadmap

The redesign proceeds in the order below. Each implementation phase requires the matching file in `docs/prompts/`, a baseline status check, focused changes, and reported verification. Setup completion does not authorize application redesign.

## Phase A — Foundation

1. Complete and preserve the repository audit.
2. Finalize root project instructions.
3. Validate the smallest project skill set.
4. Configure supported custom agents.
5. Document MCP/browser workflow and limitations.
6. Finalize the design system.
7. Resolve the duplicate/empty root `app/` route conflict as the first separately approved implementation task.
8. Establish a passing or explicitly baselined TypeScript, ESLint, build, and `/` route check.

Exit criteria: workflow files validate, user-owned source changes are preserved, `/` renders in development and production mode, and remaining baseline failures are documented.

## Phase B — Navigation

9. Refine the header hierarchy and navigation contract.
10. Verify accessible mobile navigation, focus containment/restoration, scroll locking, Escape, current-section state, and touch targets.

## Phase C — Hero

11. Establish hero typography and positioning.
12. Clarify the primary and secondary CTAs.
13. Add at most one subtle visual/glass depth layer that is nonessential to readability.

## Phase D — Services

14. Build a scannable services layout from verified portfolio data.
15. Add service interaction only when it reveals useful information and remains keyboard/touch accessible.

## Phase E — Projects

16. Build the project showcase around evidence and role clarity.
17. Add case-study presentation for problem, contribution, technology, and verified outcome.
18. Add project interaction without hiding core projects in autoplay or hover-only states.

## Phase F — About

19. Refine personal positioning for businesses, clients, and employers.
20. Present only verified credibility signals, dates, and claims.

## Phase G — Process

21. Present the working process as a readable sequence that does not require a fixed-width canvas.

## Phase H — Skills

22. Present technical capabilities with meaningful grouping and no continuous orbital/marquee dependency.

## Phase I — Contact

23. Clarify the contact CTA and direct-contact alternatives.
24. If a form remains, implement labels, autocomplete, inline/live feedback, validation, abuse protection, and a safe test path.

## Phase J — Footer

25. Build a concise semantic footer with centralized contact/social data and no unverified claims.

## Phase K — Quality

26. Run visual QA at representative phone, intermediate/tablet, and desktop widths.
27. Complete a WCAG 2.2 AA accessibility review.
28. Complete performance review for client boundaries, images, fonts, CSS, blur, motion, and layout shift.
29. Complete responsive testing, including long content and short viewports.
30. Finalize truthful metadata, canonical/domain decision, social image, robots, sitemap, and structured SEO only where appropriate.

## Phase L — Production

31. Review the complete final diff and `git diff --check`.
32. Run clean TypeScript, lint, and production build checks.
33. Run final browser verification against production mode.
34. Prepare a focused commit only after the user requests it.
35. Push `redesign/obsidian-glass` only after explicit user instruction and upstream confirmation.
36. Review the pull request/diff and outstanding risks.
37. Merge only after user approval.

## Cross-Phase Gates

- User instructions override general skill guidelines.
- Do not alter personal facts, clients, testimonials, dates, metrics, domain, or contact details without owner confirmation.
- One phase must not redesign unrelated sections.
- New dependencies require a demonstrated need, compatibility review, and user-visible justification.
- Every phase reports files changed, verification performed, evidence, and remaining issues.
- Browser-unverified visual work is incomplete when browser tooling is available; if unavailable, record the exact limitation and manual checks.
- The interface must remain coherent without backdrop blur. If removing blur collapses hierarchy, revise the composition.
