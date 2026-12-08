---
impeccable:design-schema: 1
---

# SUU ƠI Tea & Coffee Design

## Color

- Cream: `#F6F1E9` — page background and quiet surfaces.
- Coffee: `#49382E` — primary text, wordmark, and primary actions.
- Deep coffee: `#30251F` — pressed and hover states.
- Warm brown: `#A9876B` — restrained secondary accents and focus.
- White: `#FFFFFF` — menu-card surfaces and high-contrast text.
- River: `#879A91` — supporting brand color.
- Deep river: `#536B61` — selected filters and secondary headings.
- Warm dividers use a translucent coffee tint; keep contrast and color roles consistent.

## Typography

- Display headings: Bricolage Grotesque, with compact tracking and confident weight.
- Brand lockup: use the supplied horizontal logo artwork; do not recreate its lettering with a typeface.
- Interface and body: Be Vietnam Pro, selected for clear Vietnamese diacritics.
- Use a clear display/body hierarchy; keep supporting copy readable and avoid decorative labels.

## Layout

- Use a centered content width up to 1240px with generous section spacing.
- The desktop hero pairs left-aligned copy and actions with a large, unoverlaid riverside photograph.
- On small screens, stack the hero copy and photograph; preserve full-width touch-friendly actions.
- Use a three-column menu grid on wide screens, reducing columns as space requires.
- Keep the header and menu filters sticky where they help navigation; provide a compact mobile quick-navigation bar.
- The gallery uses two supplied photographs in an intentionally uneven composition.

## Components

- Use the supplied horizontal “SUU ƠI / TEA & COFFEE” logo: transparent dark ink on the cream header and its light-ink variant on the dark footer. Keep the link's accessible name; do not use “SUU ƠII”.
- Primary actions are coffee-brown pills; secondary actions use a quiet outline.
- Menu filters are native buttons with a clear selected state.
- Menu cards preserve the existing menu data. Where a shared drink photo would imply a false item-specific image, use a quiet category-led illustration instead.
- Address actions open Google Maps from the configured address or copy that address; load the embedded map only on request.
- Only render social links when real URLs are configured. Do not invent ordering, account, contact, or opening-hour details.

## Motion and accessibility

- Keep scroll reveals, hover feedback, and menu transitions short and subtle.
- Honor `prefers-reduced-motion` while preserving visible state changes.
- Maintain visible keyboard focus, semantic landmarks and headings, descriptive image text, and accessible filter state.
- Keep touch actions at least 44px tall and account for mobile safe areas.

## Content and data

- Store the address and menu outside the page rendering logic in `js/menu-data.js`.
- The website is informational; there is no cart, ordering, login, or payment flow.
- Use only the supplied café and drink photographs until item-specific imagery is provided.
