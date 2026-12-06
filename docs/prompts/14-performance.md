# 14 — Performance Review

## Responsible agent

`performance_reviewer`.

## Required skills

- `portfolio-release-gate`
- `portfolio-browser-qa` when runtime rendering evidence is required

## MCPs that may be used

Browser through `node_repl`. Use bundled Next.js 16 docs for framework-specific recommendations.

## Inspect

Active route/import graph, Server/Client boundaries, build output, dependency usage, image bytes/dimensions/loading, fonts, remote assets, CSS size, blur/filter area, continuous animation, layout measurements, re-renders, hydration suppression, layout shift, and Core Web Vitals risks.

## May modify

Nothing. Findings-only unless the user separately authorizes optimization.

## Must not modify

Dependencies, lockfile, source, assets, build configuration, or Git state. Do not call code unused without tracing imports and runtime ownership.

## Verification

Record commands and measured evidence. Confirm expected routes in build output. Separate high-confidence source findings from metrics requiring production hosting/field data. Prefer material wins over micro-optimizations.

## Required report

Report changed files as `None`, findings by impact with evidence and expected benefit, current passes, measurement limitations, recommended order, and all remaining issues.
