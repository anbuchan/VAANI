# VAANI – Real-Browser Acceptance Report

**Project:** `C:\Users\anbuc\.gemini\antigravity\scratch\vaani`  
**Origins Tested:** `http://127.0.0.1:8000` and `http://127.0.0.1:8000/storefront/biz-meera-001`  
**Viewports Tested:** `1440×900` (desktop), `390×844` (mobile). *(1366×768, 1024×768, and 768×1024 were NOT separately captured in browser automation.)*

## Test Results Summary

| Check | Outcome | Evidence |
|---|---|---|
| Initial load & browser console (`http://127.0.0.1:8000`) | **PASS** | HTTP `200`, `0` console errors |
| Network requests after fix (`/static/img/placeholder-product.svg`) | **PASS** | `0` failed requests across 48 requests on Welcome + Dashboard |
| Welcome logo (`40×40px` + `VAANI` text) | **PASS** | `40×40px` at `(32, 14)` inside `126.6×40px` brand button |
| Welcome vertical scroll & horizontal overflow | **PASS** | Footer scrolled `y=1473.4` → `y=567.0`; `body` width `856.8px <= 1440px` |
| Welcome `"Sign In"` button contrast | **PASS** | White text inside bordered pill on `#141416` header |
| Language pills `EN`/`தமிழ்`/`हिंदी` & `aria-pressed` | **PASS** | `aria-pressed` toggles `"true"`/`"false"`; H1 + Dashboard labels switch |
| Dashboard sidebar logo & active highlight | **PASS** | `40×40px` at `(20, 20)`; only active nav item highlighted |
| Dashboard 6 KPI cards & `48px` `"Tap to speak"` pill | **PASS** | 6 KPI cards rendered; pill measured `199.4×48px` |
| Dashboard Meera portrait & speech bubble | **PASS** | `64×64px` portrait with `"Fresh homemade murukku & snacks ready!"` |
| Insights (`#insights`) real data & 6-bar chart | **PASS** | `₹2,830` Total Revenue, `7` Total Orders, 6 bars including `11-30` (`₹1600`) |
| Mobile (`390×844`) responsive layout | **PASS** | Zero horizontal overflow (`384.8px <= 390px`), hamburger + bottom nav |
| Storefront hero avatar (`#heroCharacter`) | **PASS** | Meera portrait renders cleanly inside circular avatar (no `"meera"` text overflow) |
| Storefront Buyer AI chat (`"Can you give murukku for 110?"`) | **PASS** | `POST /api/storefront/biz-meera-001/inquiry` → `200`, enforces `₹130` min price |
| Discovery (`#discovery`) in running server | **FAIL (fixed in code, requires server restart)** | Running `uvicorn` held stale `_db` in RAM; added `owner_name`/`location`/`top_products` in `database.py` + frontend fallbacks in `app.js` |
| Viewports `1366×768`, `1024×768`, `768×1024` | **NOT TESTED** | Only `1440×900` and `390×844` were tested in browser automation |
| Live microphone permission capture | **NOT TESTED** | Web Speech API mic permission requires manual user interaction in browser |
