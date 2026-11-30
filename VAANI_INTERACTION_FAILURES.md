# VAANI – Interaction Failures & Resolutions

| # | Defect Observed in Real Browser | Root Cause | Resolution | Status |
|---|---|---|---|---|
| 1 | `GET /static/img/placeholder-product.svg` returned `404` | File missing from `static/img/` | Created `static/img/placeholder-product.svg` | **FIXED & VERIFIED (HTTP 200)** |
| 2 | Welcome `"Sign In"` button low contrast | White/light text on white background | Styled `.welcome__header .btn--ghost` with translucent pill & `#FFFFFF` text | **FIXED & VERIFIED** |
| 3 | `.lang-pill` `aria-pressed` stayed `"false"` | Click handler didn't update `aria-pressed` | Added `p.setAttribute('aria-pressed', String(isMatch))` in `app.js` | **FIXED & VERIFIED** |
| 4 | `Dashboard` stayed highlighted on sub-views | `showScreen()` only toggled `.is-active`, not `.active` | Updated `showScreen()` to toggle both `.active` and `.is-active` | **FIXED & VERIFIED** |
| 5 | Insights (`#insights`) showed `₹0` / `0` orders | `app.js` read `data.sales_total` instead of `data.summary.total_revenue` | Updated `loadInsights()` to read `data.summary` | **FIXED & VERIFIED (`₹2,830` / `7` orders)** |
| 6 | Storefront hero rendered `"meera"` text overflowing circle | `storefront.html` set `textContent = b.character` | Updated `#heroCharacter` to render `vaani-characters.png` sprite | **FIXED & VERIFIED** |
| 7 | Storefront chat returned `"product is not available"` | `product_id` was empty when asking in general chat | Added product name matching & first-product fallback in `app/main.py` & `storefront.html` | **FIXED & VERIFIED (`₹130` enforced)** |
| 8 | Discover showed `"Owner: undefined · undefined"` | Running `uvicorn` held old `app/database.py` in memory | Added `owner_name`/`location`/`top_products` in `app/database.py` + fallbacks in `app.js` | **FIXED IN CODE (requires `uvicorn` restart to reload Python module)** |
