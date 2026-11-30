# VAANI – End-to-End Demo Verification Results

**Test Suite:** `tests/verify_e2e.py`  
**Command:** `python tests/verify_e2e.py`  
**Outcome:** **ALL TESTS PASSED (Exit Code 0)**

## 1. Scenario A: Meera (Tamil, Homemade Snacks)
1. **Onboarding / Profile**: Updated entrepreneur profile to Meera (`Meera Homemade Snacks`, `Tamil`, `meera`) via `PUT /api/entrepreneur` → **PASS**.
2. **Voice Instruction**: Sent `"I have 30 boxes of murukku ready at 150 rupees each. Do not sell below 130 rupees."` to `POST /api/voice/process` → Detected `ADD_PRODUCT`, `quantity=30`, `price=150.0`, `min_price=130.0` → **PASS**.
3. **Action Approval & Execution**: Executed plan via `POST /api/voice/execute` → **PASS**.
4. **Promotional Poster**: Generated Tamil festive poster via `POST /api/promotions/poster` (`content.price == "₹150"`) → **PASS**.
5. **Buyer Negotiation**: Customer asked `"Can you give this for 110?"` via `POST /api/storefront/biz-meera-001/inquiry` → VAANI rejected ₹110 and countered with `₹130` minimum price → **PASS**.
6. **Order & Inventory Sync**: Placed order for 2 boxes via `POST /api/storefront/biz-meera-001/order` → Stock updated `30 -> 28` → **PASS**.
7. **Order Status Update**: Updated order status to `confirmed` via `PUT /api/orders/{id}/status` → **PASS**.
8. **Oversell Prevention**: Attempted order for `9999` boxes → Rejected with HTTP `400` → **PASS**.

## 2. Scenario B: Non-Food Business (Kavya – Boutique & Tailoring)
1. **Product Creation**: Created `Silk Designer Blouse` (`₹650`, min `₹550`, stock `12`) via `POST /api/products` → **PASS**.
2. **Boutique Poster**: Generated poster via `POST /api/promotions/poster` → **PASS**.
3. **Buyer Negotiation**: Customer asked for `₹450` → VAANI enforced `₹550` minimum price → **PASS**.
4. **Order & Inventory Sync**: Placed order for 2 pieces → Stock updated `12 -> 10` → **PASS**.

## 3. Infrastructure, Languages & Assets
- `GET /`, `GET /storefront/biz-meera-001`, and all CSS/JS static assets returned HTTP `200`.
- All 6 language dictionaries (`en`, `ta`, `hi`, `kn`, `ml`, `te`) verified present in `static/js/i18n.js`.
- All 6 minimal-vector characters and 4 CSS keyframe animations verified in `static/js/characters.js`.
- Live `uvicorn app.main:app --host 127.0.0.1 --port 8000` startup verified via `/api/health` (`{"status":"ok","service":"VAANI API","version":"1.0.0"}`).
