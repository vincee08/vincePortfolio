# Vince Buladaco Portfolio Design System

## Direction

The portfolio uses a compact editorial layout. UI/UX Pro Max informed the visible grid, strong hierarchy, and restrained motion. The existing green and cream palette, Inter, and genuine project imagery establish the visual identity. The sticky navigation and focused overlays use translucent surfaces. Components use semantic CSS tokens from `src/app/redesign.css`.

## Canonical Palette

| Name | Value | Primary use |
|---|---|---|
| Deep Forest | `#022E24` | Dark canvas, light headings |
| Moss Shadow | `#1F4D3A` | Dark elevation, light interactive color |
| Eucalyptus | `#4F8F75` | Tonal variation |
| Sage Mist | `#9FC3B2` | Dark accents, borders, detail |
| Pale Lichen | `#F7F1EC` | Light canvas, dark headings |

Transparent and mixed variants of these values may be used for surfaces, shadows, borders, and hover states. Error colors may be introduced only when a real validation state requires them.

## Semantic Colors

The tokens `--color-bg-canvas`, `--color-bg-deep`, `--color-surface-default`, `--color-surface-soft`, `--color-text-primary`, `--color-text-secondary`, `--color-text-inverse`, `--color-accent`, `--color-accent-hover`, `--color-border-subtle`, `--color-border-default`, `--color-border-strong`, and `--color-focus` change with the theme. Dark and light themes have separate surface and text decisions. Do not add section-specific accent palettes.

Text must reach WCAG 2.2 AA contrast on its actual surface. Check translucent surfaces with the composed background. Meaningful boundaries and focus indicators need at least 3:1 contrast against adjacent colors.

## Typography

- One optimized Inter instance provides the site's body and interface typography.
- Default body size: `1rem`, with `0.875rem` only for supporting text and controls.
- Section headings use `clamp(1.875rem, 3.5vw, 2.75rem)`.
- The hero uses Barlow Condensed ExtraBold for the name, Inter for the professional highlights, and an italic Georgia greeting.
- Paragraph line height ranges from approximately `1.55` to `1.65`, with a maximum measure near 65 characters.
- Supporting labels use `0.875rem` and standard capitalization.
- Headings use restrained weight and tracking; avoid decorative display fonts.

## Layout and Spacing

- Base spacing follows a 4px scale. Common steps: 8, 12, 16, 24, 32, 48, 64, 80, 96, and 128px.
- The `--size-container-wide` token caps the layout at `74rem`.
- The `--space-page-gutter` token provides `1rem` on phones, `1.5rem` on tablets, and `2rem` on desktops.
- The `--space-section-block` token provides `2.75rem` on phones, `3.25rem` on tablets, and `4rem` on desktops.
- Reading content should normally stay within `45rem` or around 65 characters.
- Use `site-container`, `section`, `section-head`, and shared card, button, tag, and form classes. Avoid percentage-based global container overrides.
- Responsive content begins as one column. Grids are introduced only where the available width supports readable cards.

## Shape and Depth

- Small radius: `0.375rem`; control radius: `0.625rem`; card radius: `1rem`.
- Borders are one CSS pixel and use semantic border tokens.
- Shadows are reserved for floating navigation and dialogs. Avoid glow, nested glass, and large blur filters.
- Alternating flat surfaces and one-pixel rules separate sections.

## Interactions and Motion

- Fast state change: `180ms`; normal transition: `280ms`; easing: `cubic-bezier(.2,.8,.2,1)`.
- Hover elevation is at most 2px and has an equivalent visible keyboard focus treatment where relevant.
- Essential content is visible without entrance motion.
- Under `prefers-reduced-motion: reduce`, nonessential transitions and animations stop.
- Controls should be at least 44 by 44 CSS pixels. Focus uses a 2px outline with offset.

## Components

- **Navigation** stays 64px high and uses a subtle translucent surface after scroll. Native section anchors preserve history. The mobile menu uses a native modal dialog.
- **Hero** brings the introduction, biography, portrait, and professional highlights into the shared 74rem frame. A textured arch and a quiet offset outline frame the existing half-body portrait and its lower fade. The introduction and actions come first on phones. Tablets pair the introduction with the portrait, and desktops use three columns. The highlights sit in one tonal panel, with a two-column arrangement on tablets. Entrance motion is optional, and the desktop scroll effect moves only the ambient light.
- **About** follows the hero. Pair the editorial biography with a profile panel for Education and Current role. Feature one project screenshot alongside the lead capability and use a ruled list with case study links for the remaining capabilities. Lead the timeline with the current role and its confirmed dates. Keep descriptions open by default and leave supporting project links visible after collapse. Use brief scroll reveals and preserve the resting layout under reduced motion.
- **Selected work** uses an 84rem container and a 53/47 image-to-copy split in three alternating desktop showcases. Horizontal rules separate projects on the shared section background. Images retain their original proportions, with browser frames for live websites. Below 60rem the preview comes first. The details use three groups on desktop, two columns on tablets, and a vertical list on phones. A single Motion observer starts each visible sequence once. Reveals take 420ms with short staggers, and reduced-motion preferences keep the content in its resting state.
- **Project catalog** uses a two-up showcase for live sites and a compact, ruled list for private projects. Previews cover their frames edge to edge, with crop positions tuned to the image content. Both layouts stack on phones and use the same case-study action. Status labels carry text and an icon across the homepage, catalog, and case studies. Private projects have readable case studies without public application or source links. Keep illustrative previews labeled.
- **Case studies** pair a captioned visual with role, audience, and technology facts. The media and facts sit side by side on wider screens and follow reading order on phones. Short editorial sections explain the problem, objective, contributions, workflow, and stack where verified. When an original screenshot is unavailable, a labeled diagram uses selectable text and synthetic examples.
- **Technical reports** pair a bordered introduction and project image with a separate reading column. The shared Inter type scale and green and cream tokens carry through the sidebar, specification table, callouts, and image preview.
- **Report navigation** groups the 15 headings into Overview, Engineering, and Validation. The sticky sidebar shows the active section, reading progress, and a seven-project switcher. A sticky disclosure provides the same contents on phones and tablets.
- **Report interactions** use native disclosures for workflow steps and implementation notes and a native image dialog. Keep anchor targets clear of sticky controls, return focus after preview dismissal, and respect reduced motion. Print styles expand technical details and keep the report text, illustrations, and evidence.
- **Services** lead with website and web application offerings side by side on wider screens. The other specialties use open rows that pair scope, deliverables, and supporting work. The reading order is the same on phones. Keep the primary action linked to Contact and use subtle, optional reveals.
- **Journey** groups milestones by year with a desktop year index and a compact, inline index on smaller screens. Each ruled entry pairs date and category with the contribution, case studies, and credential where available. An outlined rail links the milestones, with filled markers and larger titles for major achievements. The existing certificate dialog enlarges real credentials, and brief, optional scroll reveals leave the timeline readable without animation.
- **Technologies & Tools** uses six ruled groups beside a static Applied in Projects panel with seven case-study links. The panel stacks below the groups on narrower screens. Each tool has a visible label and a local [Devicon](https://github.com/devicons/devicon) mark or a Lucide icon. Hover adds a subtle glow and up to 10% scale, with static glow feedback under reduced motion. The asset license lives in `public/assets/tech/LICENSE`.
- **Credentials** use the approved three-category layout with headings on the left and four equal preview columns on wide screens. Tablets use two columns and phones use one. Previews fill their columns at their original aspect ratios, with image edges outlined. Each caption pairs the issuer and date above the title, recognition type, and viewer action. The header count comes from the gallery data. The native viewer fits the full image around the controls and retains scrolling without a visible scrollbar on short viewports. It also opens from About and Journey, returns focus to the trigger, and links to the full-size image. From the gallery, it supports previous and next controls and left and right arrow keys.
- **Contact** uses explicit labels, autocomplete, inline status, and the existing Web3Forms endpoint. QA uses a mocked endpoint.

## Verification

Run TypeScript, lint, and production build for application changes. In a browser, inspect 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, and 2560px widths. Check keyboard order, focus restoration, overflow, all images, both themes, persistence, reduced motion, and console/network errors.

## Editing project reports

Edit the project’s file in `src/data/reports/` for report prose, architecture, evidence, and related projects. Edit `src/data/projects.ts` for shared titles, summaries, images, roles, technologies, and workflows used by the catalog and case studies. The report outline renders on screen and in print from those same files.
