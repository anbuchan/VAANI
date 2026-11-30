# VAANI – Browser Verification Report

## Automated Test Suite Results (`python tests/verify_e2e.py`)
- **HTTP & Asset Checks:** `GET /`, `GET /storefront/biz-meera-001`, `GET /static/css/vaani.css`, `GET /static/img/vaani-characters.png`, `GET /static/js/characters.js`, `GET /static/js/i18n.js`, `GET /static/js/agents.js`, `GET /static/js/app.js` → **ALL HTTP 200 PASS**.
- **DOM & CSS Regression Checks:**
  - All 20 critical DOM IDs (`#welcome`..`#settings`, `#dashMicBtn`, `#dashboardChar`, all 6 `#stat*` IDs, `#firstSaleJourney`) → **PASS**.
  - 6 KPI cards (`.stat-card`) and 6 Quick Actions (`.quick-action`) → **PASS**.
  - `Tap to Speak` label, `height: 48px !important`, `overflow-y: auto !important` → **PASS**.
  - Meera sprite mapping (`20% 18%`) & 6-character lineup → **PASS**.
- **End-to-End Business Workflows:**
  - Meera (Tamil, Homemade Snacks): Voice NLU (`ADD_PRODUCT`, Murukku, `30`, `₹150`, min `₹130`), poster generation, Buyer AI rejecting `₹110` and enforcing `₹130`, order placement (`30 -> 28`), status update (`confirmed`), oversell prevention (`400`) → **PASS**.
  - Kavya (Boutique & Tailoring, non-food): `Silk Designer Blouse` (`₹650`, min `₹550`), poster generation, Buyer AI enforcing `₹550` against `₹450`, order placement (`12 -> 10`) → **PASS**.

## Headless Browser & Manual Verification Status
- `playwright` and `selenium` are not installed in this Python environment, and headless Chrome (`chrome.exe --headless=new --dump-dom`) inside the restricted terminal sandbox returned an empty DOM (`Len: 0`).
- Therefore, **visual layout, scrollbar dragging, mouse hover/click hit-testing, and console inspection across `1440×900`, `1366×768`, `1024×768`, and `390×844` must be manually verified** in Chrome/Edge after hard-refreshing (`Ctrl + Shift + R`) at `http://127.0.0.1:8000`.
