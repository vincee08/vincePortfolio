# Repository Audit

Audit date: 2026-09-13

Branch observed: `redesign/obsidian-glass`

Scope: read-only application audit plus workflow preparation. No redesign implementation is authorized by this document.

## Executive Summary

The repository is a Next.js 16 portfolio with centralized content and several strong recent section rewrites, but the current development route returns 404 because an empty root `app/` directory shadows `src/app`. The working tree already contains substantial user-owned redesign changes. The next implementation phase must preserve those changes, resolve the route ambiguity first, and establish a passing baseline before visual redesign continues.

The desired Obsidian Glass direction is not yet implemented consistently. Current code mixes an older warm brown/tan system with newer warm bronze section styles. The design documentation created in this setup defines the intended obsidian/violet target without changing runtime styles.

## Architecture

| Area | Current state |
|---|---|
| Framework | Next.js `16.2.4`, App Router source under `src/app` |
| UI runtime | React and React DOM `19.2.4` |
| Language | TypeScript `5.9.3`, strict mode |
| Styling | Tailwind CSS `4.2.4` through `@tailwindcss/postcss` plus `src/app/globals.css` |
| Motion | Framer Motion `12.38.0` |
| Icons | Lucide React `1.14.0` |
| Routes | Intended single `/` route; no API routes, middleware/proxy, sitemap, or robots route |
| Content | Centralized mainly in `src/data/portfolio.ts` |
| Images | Local project, portrait, and certificate assets under `public/assets` |
| Tests | No unit, integration, Playwright, or CI configuration |

`src/app/page.tsx` composes `Navbar`, `Hero`, `About`, `AreasOfExpertise`, `TechStack`, `Projects`, `Journey`, `Testimonials`, `Certifications`, `Contact`, and an inline footer. `src/app/layout.tsx` owns metadata, fonts, `LoadingScreen`, and `CustomCursor`.

Empty top-level `app/`, `database/`, and `views/` directories are present. The empty root `app/` is operationally significant: the production build emitted only `/404`, and `curl http://127.0.0.1:3000/` returned `404 Not Found`. Do not delete it incidentally; confirm whether it is user scaffolding, then remove or relocate it in the first approved implementation task.

## Server and Client Boundaries

Strong current Server Component candidates include `page.tsx`, `Hero`, `AreasOfExpertise`, and `Projects`. Active client components include `Navbar`, `About`, `TechStack`, `OrbitalTechStack`, `JourneyPath`, `Testimonials`, `CertificateCarousel`, `Contact`, and `LoadingScreen`.

Static content in `About`, `TechStack`, `Testimonials`, and `Certifications` is currently hydrated primarily for animation. Future work should keep static content server-rendered and isolate only genuinely interactive motion or controls behind small client boundaries.

## Dependency Decisions

Preserve because source usage is confirmed:

- `next`, `react`, `react-dom`
- `typescript`, ESLint, and Next ESLint configuration
- `tailwindcss` and `@tailwindcss/postcss`
- `framer-motion`
- `lucide-react`
- `clsx` and `tailwind-merge` through `src/lib/utils.ts` and `Navbar`

Review later; do not remove during setup:

- `next-themes` is referenced only by an unmounted `ThemeProvider`.
- The `images.unsplash.com` remote pattern in `next.config.ts` has no current source usage.
- Several experimental UI alternatives are not imported by the active route.
- Six extraneous WASM packages exist in `node_modules` but are not declared dependencies; installation state alone is not proof they should be removed.

No shadcn/ui installation or `components.json` exists. Do not assume shadcn primitives are available.

## Reuse, Refactor, and Redesign Map

### Preserve and reuse

- App Router layout/page structure after resolving the duplicate `app` location.
- `portfolioData` as the content source, after claim and type review.
- `cn()` utility.
- Current user-modified `Navbar`, `Hero`, `AreasOfExpertise`, and `Projects` structures.
- Existing section anchor contract: `#projects`, `#services`, `#about`, `#journey`, and `#contact`.
- Meaningful `next/image` usage, explicit aspect-ratio wrappers, responsive `sizes`, and accurate alt text.

### Refactor deliberately

- `Navbar`: retain mobile focus handling, Escape close, scroll lock/restoration, active-section behavior, and reduced-motion scrolling; consider Intersection Observer instead of repeated geometry reads.
- `About`: split static content from the motion boundary and remove below-fold priority/preload behavior.
- `TechStack`/`OrbitalTechStack`: replace fixed 750px geometry, continuous rotation, remote raw image dependencies, hover-only labels, hydration suppression, and multi-neon styling.
- `JourneyPath`: replace the fixed `min-w-[1200px]` horizontal canvas and restore full descriptions on mobile.
- `Testimonials`: remove triplicated readable DOM and continuous marquee; verify every testimonial before publishing.
- `CertificateCarousel`: use semantic controls and a complete accessible dialog pattern.
- `Contact`: add explicit types, labels, autocomplete, live inline status, and a validated server boundary if the form is retained.
- `globals.css`: consolidate semantic tokens, remove the forced global 95% container override, and implement reduced-motion defaults.
- Metadata, fonts, and footer.

### Redesign or retire only after verification

- `LoadingScreen` blocks static content with simulated progress, locks scrolling, and temporarily creates a second `h1`.
- `CustomCursor` renders nothing while cursor-related global CSS remains.
- Unreferenced alternatives: `Services`, `ExpertiseCarousel`, `IsometricStack`, `JourneyWheel`, `ProjectCard`, `ProjectCoverFlow`, `ProjectFan`, `ProjectModal`, and `ProjectSlider`.

Do not delete experimental alternatives until their useful behavior is explicitly accounted for in the chosen implementation.

## Design and Responsive Findings

- Existing global tokens use warm brown/tan values such as `#201C19`, `#776A61`, `#C6BCAF`, `#C39173`, and `#E7E3DA`.
- Newer uncommitted sections use a second warm bronze palette including `#171513`, `#12100F`, `#CB9372`, and `#F5F1EC`.
- `.container { width: 95% !important; max-width: 95% !important; }` defeats predictable shared containers.
- `font-display` is described as Space Grotesk, but `layout.tsx` creates a second `Inter()` instance; `localFont` is imported but unused.
- Large blur fields, continuous animation, fixed visual canvases, and many one-off colors remain.

## Accessibility and UX Findings

- No skip link is present.
- Persistent navigation is rendered inside `<main>`.
- `LoadingScreen` plus `Hero` can produce two `h1` elements.
- Reduced-motion coverage is incomplete.
- Testimonials auto-advance and duplicate readable content.
- Journey content requires horizontal scrolling and hides useful descriptions on smaller screens.
- Certificate cards are clickable non-interactive elements; the modal lacks complete dialog semantics, focus containment, inert background, initial focus, and focus restoration.
- Contact labels are not programmatically associated; autocomplete is absent; blocking `alert()` is used for errors; success is not announced as a live region.
- Contact social icon links lack accessible names.
- `overflow-x: hidden` can conceal rather than fix layout defects.

## SEO, Trust, and Security Findings

- Metadata references the unverified domain `vincebuladaco.dev` and a missing `/og-image.jpg`.
- Canonical metadata, robots, sitemap, and a repository-backed social image are absent.
- Claims needing owner verification include seniority, more than a decade of experience, timeline dates, named testimonials/companies, and the “3x” API improvement.
- The 2022 timeline start appears inconsistent with the decade claim.
- Two profile image paths in portfolio data do not exist, though active sections hardcode valid portrait paths.
- Legacy project URLs contain `#`; unavailable actions must stay hidden or explicitly unavailable.
- Contact submits from the browser to Web3Forms using a client-visible key. Local storage limiting is not abuse protection, and parsing stored JSON can throw. Preserve behavior until an approved, tested replacement exists; never submit real data during QA.

## Performance Findings

- `public/assets/certificates/Deployment Accomplishment Certfiicate.png` is approximately 75.5 MB at 14,027 × 9,924 and is a release blocker until resized/compressed.
- The certificate carousel renders all certificate images and marks several below-fold images for priority loading.
- In Next.js 16, the bundled docs deprecate `Image.priority` in favor of `preload`; current below-fold usages should not be migrated mechanically to preload.
- `OrbitalTechStack` loads remote logos from jsDelivr and runs multiple continuous animation subscriptions.
- Large backdrop blurs and many static sections hydrated for decoration increase rendering and JavaScript cost.

## Baseline Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Fail: 19 errors and 18 warnings in existing code |
| `npm run build` | Compiles and type-checks, but emits only `/404` because the intended route is not discovered |
| HTTP `/` | `404 Not Found` |
| Browser visual check | Blocked in this session by Browser bridge error: `missing field sandboxPolicy` |

Active lint blockers include explicit `any` in `Contact` and `JourneyPath`, plus a React static-component violation in `OrbitalTechStack`. Other failures occur in unreferenced experimental components and must still be resolved or intentionally excluded before production.

## Git State and Safety

- Current branch: `redesign/obsidian-glass`.
- `main`, `origin/main`, and the redesign branch pointed to commit `9358614` during audit; no branch upstream is configured.
- Existing tracked changes: `AGENTS.md`, `Navbar.tsx`, `AreasOfExpertise.tsx`, `Hero.tsx`, `Projects.tsx`, and `portfolio.ts`.
- Existing untracked work included `.agents/` role drafts and `docs/design-system.md`.
- `core.autocrlf=true` and no `.gitattributes` exists; avoid line-ending-only churn.

All application changes listed above pre-date this setup pass and are user-owned. Do not stage or commit them as part of workflow setup without explicit review.

## Must-Not-Break Contract

- Section anchors and navigation behavior.
- Mobile menu keyboard behavior, focus restoration, and scroll control.
- Hero CTAs and portrait.
- Centralized portfolio facts and existing real assets.
- Project placeholder presentation and contact discussion path.
- Certificate browsing, enlargement, Escape behavior, and scroll restoration until replaced by a fully accessible equivalent.
- Contact fields, direct contact methods, social links, submission lifecycle, and feedback until a safe replacement is approved.
- Existing meaningful alt text, stable image dimensions, and all current user changes.
