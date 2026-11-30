# VAANI – Global Motion System

**Project:** `C:\Users\anbuc\.gemini\antigravity\scratch\vaani`

## Motion Tokens
- `--motion-ease`: `cubic-bezier(0.22, 1, 0.36, 1)`
- `--motion-fast`: `180ms`
- `--motion-base`: `260ms`
- `--motion-slow`: `380ms`

## Implemented Motion Primitives (`static/css/vaani.css` & `static/js/app.js`)
1. **Screen Transitions:** `.screen.active` uses `fadeSlideUp` (`opacity` + `translateY(10px) -> 0`) with `position: relative` so screens never overlap or trap scrolling.
2. **Staggered Card Entrances:** `.stat-card`, `.quick-action`, `.product-card`, `.order-card`, `.discovery-card`, and `.insight-card` animate in with `vaaniFadeUp` and `20ms`–`195ms` stagger delays.
3. **KPI Count-Up (`_animateCounter`):** Smooth `requestAnimationFrame` cubic ease-out counter animation driven by real `/api/dashboard/metrics` values.
4. **Interactive Buttons & Loading:** `2px` hover lift, `scale(0.97)` press feedback, `.btn.is-loading` inline spinner, and `:disabled` styling.
5. **Modals & Keyboard Escape:** `.modal:not(.hidden)` animates via `vaaniModalIn`; `Escape` closes modals, bottom sheets, and mobile sidebar.
6. **Voice & Chart Motion:** `#voiceStateIndicator[data-state]` styles `idle`, `listening`, `processing`, `responding`, and `error`; equalizer bars animate only on hover/listening; `#salesBarChart` bars grow via `vaaniBarGrow`.
7. **Accessibility:** `@media (prefers-reduced-motion: reduce)` disables all non-essential animations and transitions.
