# VAANI – Complete UI/UX & Interaction Transformation Plan

**Project:** `C:\Users\anbuc\.gemini\antigravity\scratch\vaani`

## Phase 1 Audit Findings
1. **Motion & Screen Transitions:** Screens switch via `.active` without a unified motion system (`--motion-ease`, staggered card entrances, modal scale/fade, Escape-key handling, or button loading/disabled states).
2. **Voice Assistant States:** `#voice` needs clearer visual differentiation between `idle`, `listening`, `processing`, `responding`, and `error` states, with animated equalizer/waveform bars active only when listening/speaking and clear mic-permission error recovery.
3. **Dashboard & KPI Counters:** KPI values (`statProducts`, `statLowStock`, `statActiveOrders`, `statCompleted`, `statRevenue`, `statEnquiries`) update abruptly instead of animating smoothly (`animateCountUp()`).
4. **Product Form & Discovery:** `#product-form` has live preview elements (`#productPreviewName`, `#productPreviewPrice`) that need live input binding; `#discovery` category filter chips (`.filter-chip`) need active click filtering against `/api/discovery`.
5. **Insights & Charts:** `#salesBarChart` needs animated bar growth (`scaleY` from `0` to `1`) and clear metric explanations.
6. **Consistent Inner-Screen Layout:** `#voice`, `#products`, `#product-form`, `#orders`, `#inventory`, `#promotions`, `#insights`, `#discovery`, and `#settings` need consistent `max-width: 1200px` centered editorial containers, `#FFFFFF` cards (`1px solid #E7E5E4`), clear headers, and responsive mobile padding.
7. **Storefront (`static/storefront.html`):** Needs matching `#141416` obsidian + `#FAF8F5` cream + `#7C3AED` lavender editorial styling and `vaani-logo.png` + `vaani-characters.png` sprite portrait integration.

## Transformation Architecture
- **Phase 2–3:** Establish unified CSS design & motion tokens (`--vaani-ease`, `--vaani-duration-*`, `@keyframes vaaniFadeUp`, `@keyframes vaaniModalIn`, `.is-loading` button spinner, `.skeleton-shimmer`) in `static/css/vaani.css` with `prefers-reduced-motion` support.
- **Phase 4–6:** Enhance `static/js/app.js` with:
  - `animateCountUp()` for KPI cards using real API data
  - Live product preview binding in `ProductManager`
  - Category filter chips in `loadDiscovery()`
  - Animated bar chart in `loadInsights()`
  - Distinct Voice Assistant states (`idle`, `listening`, `processing`, `responding`, `error`) + mic permission error handling
  - Global `Escape` key closing for modals/bottom-sheets/mobile-sidebar + button loading state helper (`setButtonLoading()`)
  - `storefront.html` visual & character alignment
- **Phase 7–9:** Run `python tests/verify_e2e.py`, verify all 6 languages & workflows, and publish all 6 final reports.
