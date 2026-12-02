# Vince Buladaco Portfolio Design System

## Direction

Premium corporate and enterprise presentation. Typography, evidence, and clear navigation carry the design. Glass is limited to the sticky navigation and focused overlays. Components use semantic CSS tokens from `src/app/redesign.css` rather than local color values.

## Canonical Palette

| Name | Value | Primary use |
|---|---|---|
| Deep Forest | `#022E24` | Dark canvas, light headings |
| Moss Shadow | `#1F4D3A` | Dark elevation, light interactive color |
| Eucalyptus | `#4F8F75` | Tonal lift and subtle atmospheric gradients |
| Sage Mist | `#9FC3B2` | Dark accents, borders, detail |
| Pale Lichen | `#F7F1EC` | Light canvas, dark headings |

Transparent and mixed variants of these values may be used for surfaces, shadows, borders, and hover states. Error colors may be introduced only when a real validation state requires them.

## Semantic Colors

The tokens `--color-bg-canvas`, `--color-bg-deep`, `--color-surface-default`, `--color-surface-soft`, `--color-text-primary`, `--color-text-secondary`, `--color-text-inverse`, `--color-accent`, `--color-accent-hover`, `--color-border-subtle`, `--color-border-default`, `--color-border-strong`, and `--color-focus` change with the theme. Dark and light themes have separate surface and text decisions. Do not add section-specific accent palettes.

Text must reach WCAG 2.2 AA contrast on its actual surface. Check translucent surfaces with the composed background. Meaningful boundaries and focus indicators need at least 3:1 contrast against adjacent colors.

## Typography

- One optimized Inter instance provides body and display typography. Do not duplicate the font with another variable.
- Default body size: `1rem`, with `0.875rem` only for supporting text and controls.
- Section heading: `clamp(2rem, 4vw, 3.5rem)`.
- Hero heading: `clamp(2.6rem, 6vw, 5.25rem)`.
- Paragraph line height: approximately `1.65` to `1.75`, with a maximum measure near 65 characters.
- Eyebrows are `0.75rem`, uppercase, and never carry essential facts alone.
- Headings use restrained weight and tracking; avoid decorative display fonts.

## Layout and Spacing

- Base spacing follows a 4px scale. Common steps: 8, 12, 16, 24, 32, 48, 64, 80, 96, and 128px.
- `--size-container-wide`: `80rem` maximum.
- `--space-page-gutter`: `1.25rem` phone, `2rem` tablet, `3rem` desktop.
- `--space-section-block`: `5rem` phone, `6rem` tablet, `8rem` desktop.
- Reading content should normally stay within `45rem` or around 65 characters.
- Use `site-container`, `section`, `section-head`, and shared card, button, tag, and form classes. Avoid percentage-based global container overrides.
- Responsive content begins as one column. Grids are introduced only where the available width supports readable cards.

## Shape and Depth

- Small radius: `0.375rem`; control radius: `0.625rem`; card radius: `1rem`.
- Borders are one CSS pixel and use semantic border tokens.
- Shadows are reserved for floating navigation and dialogs. Avoid glow, nested glass, and large blur filters.
- Atmospheric gradients use low-opacity Eucalyptus or Sage Mist and never carry text contrast alone.

## Interactions and Motion

- Fast state change: `180ms`; normal transition: `280ms`; easing: `cubic-bezier(.2,.8,.2,1)`.
- Hover elevation is at most 2px and has an equivalent visible keyboard focus treatment where relevant.
- Essential content is visible without entrance motion.
- Under `prefers-reduced-motion: reduce`, nonessential transitions and animations stop.
- Controls should be at least 44 by 44 CSS pixels. Focus uses a 2px outline with offset.

## Components

- **Navigation:** sticky, 64px phone and 72px desktop, with a subtle translucent surface after scroll. Native section anchors preserve history. The mobile menu uses a native modal dialog.
- **Hero:** split layout at desktop, with the name as the main heading and the full portrait at its original proportions. Stacked layout on phones.
- **Projects:** use responsive grids with one column on phones and two on tablets. Selected Work has three columns on desktop. More Projects stays at two columns for readable descriptions. Image previews fill their frames, and project highlights use native disclosure controls.
- **Technology:** static groups with locally hosted Devicon brand marks and Lucide icons for REST APIs and IoT sensors. Each item has a visible text label. The asset license lives in `public/assets/tech/LICENSE`.
- **Journey:** a connected timeline ordered from newest to oldest, with milestones and links to the relevant portfolio projects.
- **Credentials:** 3:2 thumbnails fill their frames. The native modal uses the selected certificate's aspect ratio to display the full original artwork.
- **Contact:** explicit labels, autocomplete, inline status, and the existing Web3Forms endpoint. Never send real contact data during QA.

## Verification

Run TypeScript, lint, and production build for application changes. In a browser, inspect 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, and 2560px widths. Check keyboard order, focus restoration, overflow, all images, both themes, persistence, reduced motion, and console/network errors.
