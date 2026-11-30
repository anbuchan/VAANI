# VAANI – Dashboard Layout Audit

## Inspected Files
- `static/index.html` (`#dashboard`, lines 515–680)
- `static/css/vaani.css` (`.mic-btn`, `.stats-grid`, `.dashboard__header`, `.dashboard__hero`, `.dashboard__body`)
- `static/js/app.js` (`_syncProfileUI`, `_renderMetrics`, `init`)
- `static/js/characters.js` (`VAANI_CHARACTERS`, `CharacterManager`)
- `static/js/i18n.js` (`I18n`, `TRANSLATIONS`)

## Findings
1. **Oversized Circular Voice Button:** `.mic-btn` (`vaani.css:1705` and `:4003`) applied `width: 136px; height: 136px; border-radius: 50%; font-size: 56px;` to `#dashMicBtn`, clipping `"Tap to Speak"`.
2. **Displaced KPI Cards:** `.stats-grid` (`vaani.css:2123`, `:4096`) used `repeat(4, 1fr)` with inner padding on a 6-card list, leaving an awkward gap.
3. **Header & Greeting Collision:** `#dashGreetName` rendered `"Hello, Meera!"` after `"Good morning,"` and `#dashboard__header` lacked a clean utility-bar title + right-aligned language/notification group.
4. **Character Sync Gap:** `#sidebarUser` and `#profileBtn` kept `data-character="vaani"` instead of switching to `meera` for `biz-meera-001`.
5. **Enquiries KPI Static:** `#statEnquiries` stayed at hardcoded `7` because `/api/dashboard/metrics` did not return `enquiries`.
