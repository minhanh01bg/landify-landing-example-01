# Landify Landing Page Example 1 — Design Spec (2026-03-26)

## Goal
Rebuild “Landing page example 1” from the Landify UI Kit v2 Figma file as a production-grade SaaS landing page, matching layout, typography, spacing, and colors 1:1 with the design.

## Scope
In-scope (full page):
- Header / Navigation
- Hero
- Logos / Brand strip
- Features grid
- Metrics / Stats
- Testimonials
- CTA (Download / Get Started)
- Footer

Out of scope:
- Backend, CMS, or dynamic data fetching
- Animations beyond what is required for layout fidelity
- Alternate themes or variants not in Example 1

## Architecture
- Next.js App Router page: `app/page.tsx` composes section components.
- Section components in `app/_sections/` (stateless server components).
- Static data co-located in each section file (copy, lists, metrics, testimonials) to preserve fidelity.
- Images stored in `public/` and rendered via `next/image` where applicable.

## Typography & Tokens
- Typography scale (H1/H2/Subhead/Body/Caption) must match Figma values for font size, line height, and letter spacing.
- Colors mapped 1:1 from Figma: primary, secondary, text, background, surface, muted, border.
- Spacing scale consistent with Figma; section padding and gutters preserved.
- Container width and grid/gutter measurements match the layout in Example 1.

## Layout & Components
Each section is a self-contained component with the exact structure from Figma:
- Header: logo + nav + primary CTA.
- Hero: headline, supporting text, CTA(s), and hero visual if present.
- Logos: brand row with consistent sizing and spacing.
- Features: grid layout with icon/title/description.
- Metrics: numeric highlights + labels.
- Testimonials: quote cards with avatar/name/title.
- CTA: download/get started block with primary action.
- Footer: multi-column links + legal.

## Data Flow
- No runtime data flow. All data is static.
- No client state required.

## Accessibility
- Proper heading hierarchy (H1 once in Hero; H2 per section).
- Buttons and links with clear labels.
- Decorative icons marked `aria-hidden`.
- Images have meaningful `alt` text; purely decorative images use empty alt.

## Error Handling
- None required (static page).

## Testing
- Manual visual QA vs Figma for each section.
- Responsive checks for mobile/tablet/desktop breakpoints.

## Risks / Notes
- Must read Next.js guide in `node_modules/next/dist/docs/` before coding, per AGENTS rule.
- Ensure Tailwind v4 usage aligns with existing setup in `app/globals.css`.
