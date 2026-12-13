# Component Catalog

## Purpose

Track reusable components and intended usage.

## Core Buckets

- components/backgrounds/: Background variants.
- components/buttons/: Shared button primitives and interactions.
- components/footer/: Footer patterns.
- components/header/: Header and navigation patterns.
- components/hero/: Hero section variants.
- components/icons/: Shared icon components.
- components/page_specific/: Components tied to specific pages.
- components/seasonal/: Seasonal and holiday-themed visual effects.

## Suggested Entry Format

For each component, document:

- Name
- Path
- Props
- Typical use case
- Notes or constraints

## Example Entry

Name: BackToTopButton
Path: components/buttons/BackToTopButton.jsx
Props: none
Use case: Long pages requiring quick top navigation
Notes: Ensure visibility and contrast on all backgrounds

## Seasonal Components

Name: Component_Snowflakes
Path: components/seasonal/Snowflakes.jsx
Props: none
Use case: Holiday season visual decoration with falling snowflakes (December 7 - December 31)
Notes: Uses fixed positioning with CSS animations. Conditionally rendered via SeasonalEffects wrapper. `aria-hidden="true"` for accessibility since it's purely decorative.

