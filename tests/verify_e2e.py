"""
Comprehensive End-to-End Verification Suite for VAANI.
Tests:
  1. Static assets & SPA/Storefront HTML
  2. Meera (Tamil, Homemade Snacks) full end-to-end journey
  3. Kavya (Boutique & Tailoring, non-food) full end-to-end journey
  4. Inventory oversell protection & order status lifecycle
  5. Multilingual dictionary coverage (en, ta, hi, kn, ml, te)
  6. Character SVG & animation asset presence
Run with: python tests/verify_e2e.py
"""
import re
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))

from fastapi.testclient import TestClient
from app.main import app


def main():
    client = TestClient(app)

    # 1. Static & HTML endpoints
    for path in [
        "/",
        "/storefront/biz-meera-001",
        "/static/css/vaani.css",
        "/static/img/vaani-characters.png",
        "/static/img/vaani-logo.png",
        "/static/js/characters.js",
        "/static/js/i18n.js",
        "/static/js/agents.js",
        "/static/js/icons.js",
        "/static/js/app.js",
    ]:
        r = client.get(path)
        assert r.status_code == 200, f"{path} failed: {r.status_code}"
        print(f"PASS GET {path} -> 200 ({len(r.content)} bytes)")

    # 2. Meera (Tamil, Homemade Snacks) Scenario
    r = client.put(
        "/api/entrepreneur",
        json={
            "name": "Meera",
            "business_name": "Meera Homemade Snacks",
            "business_type": "Homemade Food & Snacks",
            "language": "Tamil",
            "character": "meera",
        },
    )
    assert r.status_code == 200, r.text
    assert r.json()["language"] == "Tamil"
    print("PASS Onboarding/Profile set to Meera (Tamil)")

    r = client.post(
        "/api/voice/process",
        json={
            "text": "I have 30 boxes of murukku ready at 150 rupees each. Do not sell below 130 rupees.",
            "language": "Tamil",
        },
    )
    assert r.status_code == 200, r.text
    proc = r.json()
    assert proc["intent"] == "ADD_PRODUCT", f"Expected ADD_PRODUCT, got {proc['intent']}"
    assert proc["entities"]["quantity"] == 30
    assert proc["entities"]["price"] == 150.0
    assert proc["entities"]["min_price"] == 130.0
    print("PASS Voice NLU (Meera): ADD_PRODUCT Murukku qty=30 price=150 min=130")

    r = client.post("/api/voice/execute", json={"plan": proc["action_plan"]})
    assert r.status_code == 200, r.text
    print("PASS Voice Execute (Meera)")

    r = client.get("/api/storefront/biz-meera-001/products")
    assert r.status_code == 200, r.text
    murukku = next(p for p in r.json()["products"] if "murukku" in p["name"].lower())

    # Generate promotional poster for Murukku
    r = client.post(
        "/api/promotions/poster",
        json={"product_id": murukku["id"], "template": "festive", "language": "Tamil"},
    )
    assert r.status_code == 200, r.text
    assert r.json()["content"]["price"] == "₹150"
    print("PASS Promotional poster generated (Tamil)")

    # Buyer enquiry below minimum price (₹110 < ₹130)
    r = client.post(
        "/api/storefront/biz-meera-001/inquiry",
        json={"message": "Can you give this for 110?", "product_id": murukku["id"]},
    )
    assert r.status_code == 200, r.text
    assert "130" in r.json()["response"], f"Expected 130 counter-offer, got: {r.json()['response']}"
    print("PASS Buyer AI rejected ₹110 and enforced ₹130 min price")

    # Approved order & stock reduction
    old_stock = murukku["stock"]
    r = client.post(
        "/api/storefront/biz-meera-001/order",
        json={
            "product_id": murukku["id"],
            "quantity": 2,
            "customer_name": "Lakshmi Buyer",
            "customer_phone": "+91-9876543211",
        },
    )
    assert r.status_code == 201, r.text
    order = r.json()
    r = client.get("/api/storefront/biz-meera-001/products")
    new_murukku = next(p for p in r.json()["products"] if p["id"] == murukku["id"])
    assert new_murukku["stock"] == old_stock - 2
    print(f"PASS Storefront order created ({order['id']}) & stock updated {old_stock} -> {new_murukku['stock']}")

    # Order status lifecycle update
    r = client.put(f"/api/orders/{order['id']}/status", json={"status": "confirmed"})
    assert r.status_code == 200, r.text
    assert r.json()["status"] == "confirmed"
    print("PASS Order status updated to confirmed")

    # Oversell protection
    r = client.post(
        "/api/storefront/biz-meera-001/order",
        json={
            "product_id": murukku["id"],
            "quantity": 9999,
            "customer_name": "Greedy Buyer",
            "customer_phone": "+91-9999999999",
        },
    )
    assert r.status_code == 400
    print("PASS Overselling prevented (HTTP 400)")

    # 3. Non-Food Scenario: Kavya (Boutique & Tailoring)
    r = client.post(
        "/api/products",
        json={
            "name": "Silk Designer Blouse",
            "description": "Custom stitched silk blouse with zari border",
            "category": "Boutique",
            "price": 650,
            "min_price": 550,
            "stock": 12,
            "unit": "piece",
            "available": True,
        },
    )
    assert r.status_code == 201, r.text
    blouse = r.json()
    print(f"PASS Non-food product created: {blouse['name']} (₹{blouse['price']}, min ₹{blouse['min_price']})")

    r = client.post(
        "/api/promotions/poster",
        json={"product_id": blouse["id"], "template": "boutique", "language": "English"},
    )
    assert r.status_code == 200, r.text
    print("PASS Boutique promotional poster generated")

    r = client.post(
        "/api/storefront/biz-meera-001/inquiry",
        json={"message": "Can you give this for 450?", "product_id": blouse["id"]},
    )
    assert r.status_code == 200, r.text
    assert "550" in r.json()["response"], f"Expected 550 min price, got: {r.json()['response']}"
    print("PASS Boutique Buyer AI rejected ₹450 and enforced ₹550 min price")

    r = client.post(
        "/api/storefront/biz-meera-001/order",
        json={
            "product_id": blouse["id"],
            "quantity": 2,
            "customer_name": "Ananya Customer",
            "customer_phone": "+91-9811122233",
        },
    )
    assert r.status_code == 201, r.text
    r = client.get("/api/storefront/biz-meera-001/products")
    updated_blouse = next(p for p in r.json()["products"] if p["id"] == blouse["id"])
    assert updated_blouse["stock"] == 10
    print("PASS Boutique order placed & stock updated 12 -> 10")

    # 4. Multilingual i18n coverage check
    i18n_src = (BASE_DIR / "static" / "js" / "i18n.js").read_text(encoding="utf-8")
    for lang in ["en:", "ta:", "hi:", "kn:", "ml:", "te:"]:
        assert lang in i18n_src, f"Missing language block {lang} in i18n.js"
    print("PASS All 6 languages (en, ta, hi, kn, ml, te) present in i18n.js")

    # 5. Character system & Dashboard DOM regression checks
    char_src = (BASE_DIR / "static" / "js" / "characters.js").read_text(encoding="utf-8")
    for ch in ["vaani:", "meera:", "anu:", "kavya:", "priya:", "lakshmi:"]:
        assert ch in char_src, f"Missing character {ch} in characters.js"
    assert "/static/img/vaani-characters.png" in char_src
    assert "spritePos: '20% 18%'" in char_src, "Meera must map to 2nd character (20%)"
    assert "vaaniPortraitFloat" in char_src
    print("PASS All 6 Wispr-style sprite characters & Meera mapping verified")

    html_src = (BASE_DIR / "static" / "index.html").read_text(encoding="utf-8")
    for dom_id in [
        "welcome", "onboarding", "dashboard", "voice", "products", "orders",
        "inventory", "promotions", "insights", "discovery", "settings",
        "dashMicBtn", "dashboardChar", "statProducts", "statLowStock",
        "statActiveOrders", "statCompleted", "statRevenue", "statEnquiries",
        "firstSaleJourney",
    ]:
        assert f'id="{dom_id}"' in html_src, f"Missing critical DOM ID #{dom_id}"
    assert "Tap to Speak" in html_src, "Voice button must display full 'Tap to Speak' label"
    assert html_src.count('class="stat-card ') == 6, "Must have 6 KPI cards"
    assert html_src.count('class="quick-action"') == 6, "Must have 6 Quick Actions"
    print("PASS Dashboard DOM IDs, 6 KPI cards, 6 Quick Actions & Voice Pill verified")

    css_src = (BASE_DIR / "static" / "css" / "vaani.css").read_text(encoding="utf-8")
    assert "height: 48px !important" in css_src, "Voice pill must be 48px tall"
    assert "overflow-y: auto !important" in css_src, "Page vertical scrolling must be unlocked"
    print("PASS CSS 48px voice pill & scroll-unlock rules verified")

    # 6. PWA, Media Upload & Food Hygiene Checklist
    for pwa_ep in ["/manifest.json", "/sw.js"]:
        r = client.get(pwa_ep)
        assert r.status_code == 200, f"{pwa_ep} failed: {r.status_code}"
    print("PASS PWA manifest.json & sw.js -> 200")

    # Upload a tiny valid PNG image
    png_bytes = (BASE_DIR / "static" / "img" / "vaani-logo.png").read_bytes()
    r = client.post(
        "/api/media/upload",
        files={"file": ("real-murukku.png", png_bytes, "image/png")},
    )
    assert r.status_code == 200, r.text
    up_img = r.json()["url"]
    assert client.get(up_img).status_code == 200
    print(f"PASS Media photo upload -> {up_img}")

    # Food hygiene checklist persistence
    r = client.put(
        "/api/hygiene",
        json={
            "items": {"clean_surface": True, "handwashing": True, "prep_date": True},
            "prep_date_value": "2026-11-30",
            "allergen_notes": "Contains sesame",
        },
    )
    assert r.status_code == 200, r.text
    r = client.get("/api/hygiene")
    assert r.status_code == 200 and r.json()["items"]["clean_surface"] is True
    assert r.json()["allergen_notes"] == "Contains sesame"
    print("PASS Food hygiene checklist save & reload")

    # 7. Core API health & analytics
    for ep in ["/api/dashboard/metrics", "/api/dashboard/activity", "/api/discovery", "/api/insights", "/api/health"]:
        r = client.get(ep)
        assert r.status_code == 200, f"{ep} failed: {r.status_code}"
    print("PASS All dashboard, discovery, insights & health endpoints returned 200")

    print("\nALL END-TO-END TESTS PASSED!")


if __name__ == "__main__":
    main()
