# Portfolio Engineering Guidelines

These instructions apply to the entire repository. More specific nested instructions may add constraints but must not weaken these standards.

## Instruction Priority

- Explicit user instructions have priority over general skill guidelines, reusable prompts, agent role defaults, and recommendations in project documentation.
- System, security, sandbox, and approval requirements still apply.
- When guidance conflicts, stop before an irreversible action, identify the conflict, and follow the highest-priority applicable instruction.
- A skill or specialized agent may narrow how work is performed, but it must not broaden the user's requested scope or authorize dependencies, external writes, commits, pushes, or releases.

## Project Purpose

- This is the personal portfolio of Vince Buladaco.
- Its audience includes small businesses, medium businesses, freelance clients, and employers.
- Its primary objective is to communicate credibility, technical ability, selected projects, and professional services clearly and convincingly.
- Favor truthful, verifiable evidence over inflated claims, decorative metrics, or generic marketing copy.
- Keep portfolio content centralized and separate from presentation where practical.

## Framework and Architecture

- The project uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.
- This is not the Next.js you may already know. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/`; follow current conventions and heed deprecation notices.
- Keep routes, layouts, and static sections as Server Components by default. Add `"use client"` only at the smallest boundary requiring state, effects, event handlers, animation, or browser APIs.
- Do not make static content client-rendered solely for decorative animation.
- Use `next/image` for production images unless a documented constraint requires otherwise. Provide stable dimensions, appropriate `sizes`, and accurate alternative text.
- Use `next/font` correctly; do not configure duplicate font instances as different families.
- Keep metadata aligned with real assets and the confirmed production domain.
- Do not add shadcn/ui or assume it is present. If proposed, justify its value and add only the primitives genuinely needed.

## Design Philosophy

- Build a dark, premium, minimalist interface with restrained glassmorphism.
- Minimalism is more important than decoration.
- Typography and spacing should create the primary hierarchy.
- Glass effects should support hierarchy rather than dominate the interface.
- Prefer professional, editorial presentation over futuristic spectacle.
- Every visual treatment must improve comprehension, emphasis, or usability.

## Glassmorphism Rules

- Use glass selectively, such as for navigation, a featured surface, or a focused overlay.
- Do not make every section or item a glass card.
- Use low-opacity translucent surfaces, subtle one-pixel borders, and restrained backdrop blur.
- Avoid excessive shadows, stacked blur layers, neon accents, and glow effects.
- Maintain WCAG-compliant text contrast on every translucent surface.
- Prefer depth through spacing, overlap, contrast, and layering.
- Ensure content remains readable when backdrop filtering is unavailable.

## UI Rules

- Use documented, consistent scales for spacing, typography, and border radius.
- Use consistent container widths and responsive page gutters. Avoid ad hoc global percentage overrides.
- Prefer reusable primitives for containers, sections, headings, buttons, tags, form fields, dialogs, and status messages.
- Avoid duplicated CSS, duplicated SVG icons, and parallel implementations of the same component pattern.
- Prefer semantic design tokens over repeated hex colors, opacity literals, and arbitrary pixel values.
- Keep body copy to a readable line length; do not use extremely small uppercase text for essential information.
- Use one restrained accent palette rather than unrelated section-specific neon colors.
- Do not show unavailable actions. Missing or placeholder project links must be omitted or clearly labeled unavailable.

## Typography and Spacing Rules

- Treat `docs/design-system.md` as the source of truth for type, spacing, container, radius, shadow, blur, and motion tokens.
- Use no more than two primary font families. Do not load a font for a single decorative label.
- Keep body text at least 1rem by default, with 0.875rem reserved for supporting copy; essential information must not depend on smaller text.
- Keep paragraph measure near 45–75 characters and use responsive type with bounded `clamp()` values where it improves hierarchy.
- Use the documented 4px-based spacing scale, consistent section rhythm, and shared page gutters. Do not introduce local spacing systems for individual sections.
- Use large whitespace deliberately, but do not force fixed viewport heights when content or short mobile viewports can overflow.

## UX Rules

- Provide clear navigation to the primary portfolio sections, a strong hierarchy, and a clear primary CTA.
- Make core content directly scannable; do not hide essential projects, skills, credentials, or testimonials behind automatic carousels.
- Design mobile-first and verify intermediate widths as well as phone and desktop endpoints.
- Never require horizontal page scrolling to understand core content.
- Make all interactions keyboard accessible and use native interactive elements.
- Provide visible, high-contrast focus states.
- Support `prefers-reduced-motion`; all content and functionality must remain available without motion.
- Do not use fake loading screens or simulated progress that delays static content.
- Do not use auto-advancing marquees or continuous decorative rotation for readable information.
- Communicate form errors and success inline without blocking browser alerts, and announce status changes accessibly.

## Animation Rules

- Motion must explain hierarchy, state, navigation, or direct manipulation. Decorative motion alone is insufficient justification for client rendering.
- Prefer opacity and small transforms; avoid continuous rotation, pulsing, parallax, large layout animation, and animation of blur.
- Entrance motion should normally run once, remain under the design-system duration limits, and never delay access to static content.
- Hover motion must have an equivalent keyboard-visible state where relevant and must not be required to reveal essential information.
- Under `prefers-reduced-motion: reduce`, remove nonessential movement, smooth scrolling, autoplay, and continuous animation.

## Accessibility Rules

- Target WCAG 2.2 AA for contrast, keyboard access, focus visibility, semantics, and motion.
- Maintain a logical heading hierarchy and one primary `<h1>` per page.
- Include a skip link when persistent navigation precedes the main content.
- Associate every form label with its control and add useful autocomplete attributes.
- Give icon-only controls and links accessible names.
- Decorative images use empty alt text; meaningful images require concise, contextual alt text.
- Dialogs require semantics, an accessible name, Escape handling, initial focus, focus containment, background inertness, and focus restoration.
- Carousels require named controls, keyboard operation, understandable state, and a non-animated fallback.
- Do not make a `div` clickable when a button or link is correct.
- Do not depend on hover for essential content or instructions.

## Responsive and Mobile Rules

- Avoid fixed-width canvases, large absolute translations, and desktop compositions scaled down with transforms.
- Use CSS responsive behavior rather than reading `window.innerWidth` during React render.
- Preserve useful descriptions on mobile instead of hiding them to make a desktop visual fit.
- Navigation overlays must manage focus and scrolling appropriately.
- Keep touch targets at least 44 by 44 CSS pixels where practical.
- Test long names, tags, email addresses, and project titles for wrapping and overflow.

## Performance and Image Rules

- Treat asset size as a feature constraint. Compress and resize source images before relying on runtime optimization.
- Investigate any image over 1 MB and require a clear reason before keeping it.
- Use priority or preload only for genuine above-the-fold LCP candidates, never hidden carousel images or below-the-fold portraits.
- Do not duplicate content in the DOM solely for infinite animation.
- Minimize continuous animation, large blur filters, backdrop filters, and animated layout measurements.
- Prefer Intersection Observer or another efficient strategy over repeated layout reads on every scroll event.
- Avoid unnecessary third-party image hosts and runtime network dependencies for static technology logos.
- Preserve static rendering and minimize client JavaScript and hydration work.

## Content, SEO, and Trust Rules

- Verify professional claims, dates, client names, testimonials, metrics, and experience levels before publishing.
- Never invent project outcomes, testimonial identities, performance metrics, employers, or client relationships.
- Keep role descriptions and timeline dates internally consistent.
- Confirm the production domain before setting canonical or social metadata URLs.
- Do not reference an Open Graph or social image that does not exist.
- Preserve UTF-8 text correctly; malformed punctuation or emoji is release-blocking.
- Keep contact details and social links centralized rather than hardcoded across components.

## Forms and Security Rules

- Do not put secrets or privileged API credentials in Client Components or public environment variables.
- Treat third-party public form keys according to the provider's security model and restrict them where supported.
- Client-side local storage is not a security boundary or sufficient rate limiting.
- Prefer a validated server-side submission boundary when abuse protection or secret handling is required.
- Do not submit real contact data during testing; use explicit test values and a safe endpoint or test mode.
- Avoid `any` for form and portfolio data. Use explicit TypeScript interfaces or inferred immutable types.

## Engineering Rules

- Use TypeScript and preserve strict type checking.
- Prefer reusable, focused React components with clear responsibilities.
- Keep state local and avoid state that can be derived from props or the platform.
- Avoid unnecessary dependencies and prefer existing project dependencies.
- Preserve existing functionality unless a requested change explicitly replaces it.
- Do not rewrite working functionality without a concrete reason or introduce unnecessary breaking changes.
- Remove obsolete alternatives only after confirming their useful behavior exists in the chosen implementation.
- Avoid dead imports, unused components, redundant state, and unused configuration.
- Keep implementation content-driven; portfolio facts belong in the data model, not visual components.
- Do not suppress hydration warnings to conceal deterministic rendering problems.
- After modifications, run checks appropriate to the risk: TypeScript, ESLint, production build, and targeted responsive or accessibility verification.

## Testing Rules

- Record the baseline before implementation so new failures can be distinguished from existing failures.
- For documentation-only workflow changes, validate links, paths, frontmatter/TOML syntax, prompt completeness, and `git diff --check`; application rebuilds are optional unless runtime files changed.
- For application changes, run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Report existing failures honestly; do not suppress or relabel them as passing.
- When browser tooling works, test the actual running site at phone, tablet/intermediate, and desktop widths, including keyboard navigation, focus, overflow, reduced motion, and console errors.
- Never submit real contact data during tests. Use an explicit safe test endpoint or stop before submission.

## Git Rules

- Inspect branch, status, diff, and remotes before changing files or proposing release actions.
- Work on `redesign/obsidian-glass` unless the user explicitly selects another branch. Do not modify `main` directly.
- Treat pre-existing dirty-worktree changes as user-owned. Never discard, rewrite, stage, or commit unrelated changes.
- Review `git diff --check` and the complete staged diff before any commit.
- Use focused commits whose message states the behavior or workflow delivered. Do not create a commit, push, open a pull request, or merge unless the user explicitly asks for that external or repository-state change.
- Merge only after review and user approval. Never force-push unless explicitly authorized for a clearly identified branch.

## MCP Usage Rules

- Use the smallest MCP/tool surface that materially improves correctness. MCP availability is configuration-dependent; never claim an unavailable server was used.
- Prefer the bundled Next.js 16 documentation in `node_modules/next/dist/docs/` for version-matched framework guidance. Use a documentation MCP only when configured and when local or official documentation leaves a real gap.
- Use the installed Browser workflow for actual page verification when it is operational. Its Playwright-compatible API is provided through the configured `node_repl` server; do not describe it as a standalone Playwright MCP server.
- Use GitHub tooling only for requested remote repository, issue, pull-request, or release work. Local Git inspection does not require GitHub MCP.
- Do not use design/component MCPs to paste unreviewed UI. Any generated output must be adapted to this repository, its content model, and `docs/design-system.md`.
- Follow `docs/mcp-workflow.md` for detected availability, role assignment, safety, and fallbacks.

## Skill Usage Rules

- Project skills live under `.agents/skills/<skill-name>/SKILL.md`. Load a skill only when its description matches the task or the user names it.
- Use the least capability necessary. Do not give every agent every skill, and do not invoke unrelated media, document, or deployment skills for portfolio implementation.
- Skills guide execution but do not override explicit user instructions, `AGENTS.md`, approval requirements, or scope boundaries.
- If a required skill or tool is unavailable, report the limitation and continue with the safest supported workflow instead of imitating the missing capability.
- Validate new or changed project skills with the installed skill validator before handoff.

## Specialized Agent Responsibilities

- `ui_ux_designer`: read-only design and hierarchy decisions; does not edit architecture or install dependencies.
- `senior_frontend_engineer`: scoped implementation in Next.js, React, TypeScript, Tailwind, accessibility, and performance; inspects before editing.
- `visual_qa_engineer`: read-only browser evidence for layout, interaction, and responsive behavior.
- `accessibility_reviewer`: read-only WCAG 2.2 AA review with reproducible findings.
- `performance_reviewer`: read-only rendering, image, font, CSS, animation, and bundle-risk review.
- `release_git_reviewer`: read-only branch, diff, validation, and release-readiness review; never commits or pushes by default.
- Delegate only independent, bounded work. The primary agent owns scope, resolves disagreements, integrates results, and reports limitations.

## Agent Behavior

- Inspect the structure, relevant files, repository status, and applicable Next.js documentation before modifying code.
- Preserve unrelated user changes in a dirty worktree.
- Make small, coherent changes that are easy to review and verify.
- Explain architectural decisions when they materially affect maintainability, behavior, accessibility, or performance.
- Verify changes in proportion to their risk.
- Do not blindly rewrite large parts of the application.
- Do not add libraries unless they provide clear value unavailable from existing dependencies or platform features.
- Prefer established project patterns where they meet these standards; improve them deliberately where they do not.
- Do not alter portfolio claims or personal information without calling out the change.
- Do not delete experimental or unused components as incidental cleanup during an unrelated task.

## Visual Quality Bar

The final result should feel:

- Premium
- Calm
- Modern
- Confident
- Technical
- Intentional
- Minimal

It should not feel:

- Overly futuristic
- Cyberpunk
- Template-like
- Excessively animated
- Overloaded with glass cards
- Visually noisy

When deciding between treatments, choose the one that makes the portfolio's content and credibility easier to understand with fewer effects.
