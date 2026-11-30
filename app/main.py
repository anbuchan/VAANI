"""
VAANI – FastAPI Backend
Serves the AI business-partner API for Indian women entrepreneurs.
No external API keys required.
"""
from __future__ import annotations

import os
import shutil
import uuid
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from .agents import (
    BuyerAgent,
    BusinessAgent,
    InsightsAgent,
    InventoryAgent,
    Intent,
    IntentRouter,
    OrderAgent,
    ProductAgent,
    PromotionAgent,
)
from .database import get_db

# ---------------------------------------------------------------------------
# App setup
# ---------------------------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"
STATIC_DIR.mkdir(parents=True, exist_ok=True)

app = FastAPI(
    title="VAANI – AI Business Partner",
    description="AI-powered business assistant for Indian women entrepreneurs",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")

# Agent singletons
intent_router = IntentRouter()
business_agent = BusinessAgent()
product_agent = ProductAgent()
inventory_agent = InventoryAgent()
order_agent = OrderAgent()
buyer_agent = BuyerAgent()
promotion_agent = PromotionAgent()
insights_agent = InsightsAgent()


# ---------------------------------------------------------------------------
# Pydantic models
# ---------------------------------------------------------------------------

class VoiceProcessRequest(BaseModel):
    text: str
    language: str = "English"


class VoiceConfirmRequest(BaseModel):
    action_plan: Dict[str, Any]


class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = ""
    category: str = "Snacks"
    price: float
    min_price: Optional[float] = 0.0
    stock: int = 0
    unit: str = "unit"
    image: Optional[str] = ""
    video_url: Optional[str] = ""
    available: bool = True


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    min_price: Optional[float] = None
    stock: Optional[int] = None
    unit: Optional[str] = None
    image: Optional[str] = None
    video_url: Optional[str] = None
    available: Optional[bool] = None


class OrderCreate(BaseModel):
    customer_name: str
    customer_phone: str = ""
    product_id: str
    quantity: int = 1
    amount: Optional[float] = None
    payment_status: str = "pending"
    notes: str = ""


class OrderStatusUpdate(BaseModel):
    status: str


class InventoryUpdate(BaseModel):
    stock: Optional[int] = None
    delta: Optional[int] = None


class CustomerCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = ""


class PromotionGenerateRequest(BaseModel):
    product_id: str
    language: str = "Tamil"


class PosterRequest(BaseModel):
    product_id: str
    template: str = "festive"
    language: str = "Tamil"


class EntrepreneurUpdate(BaseModel):
    name: Optional[str] = None
    business_name: Optional[str] = None
    business_type: Optional[str] = None
    language: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    opted_in_discovery: Optional[bool] = None


class BuyerInquiry(BaseModel):
    message: str
    product_id: Optional[str] = None


class NegotiateRequest(BaseModel):
    offered_price: float
    product_id: str


class StorefrontOrderRequest(BaseModel):
    customer_name: str
    customer_phone: str = ""
    product_id: str
    quantity: int = 1
    notes: str = ""


# ---------------------------------------------------------------------------
# HTML fallback helpers
# ---------------------------------------------------------------------------

_INDEX_HTML = """<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>VAANI</title></head>
<body>
<h1>🎙️ VAANI – AI Business Partner</h1>
<p>Backend is running! API docs: <a href="/docs">/docs</a></p>
</body>
</html>"""

_STOREFRONT_HTML = """<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>VAANI Storefront</title></head>
<body>
<h1>🛍️ VAANI Storefront</h1>
<p>Storefront is loading...</p>
</body>
</html>"""


def _html_response(content: str) -> FileResponse:
    # Return inline HTML as a plain response
    from fastapi.responses import HTMLResponse
    return HTMLResponse(content=content)


# ---------------------------------------------------------------------------
# Static page routes
# ---------------------------------------------------------------------------

@app.get("/", include_in_schema=False)
async def serve_index():
    index_path = STATIC_DIR / "index.html"
    if index_path.exists():
        return FileResponse(str(index_path))
    from fastapi.responses import HTMLResponse
    return HTMLResponse(content=_INDEX_HTML)


@app.get("/storefront/{business_id}", include_in_schema=False)
async def serve_storefront(business_id: str):
    sf_path = STATIC_DIR / "storefront.html"
    if sf_path.exists():
        return FileResponse(str(sf_path))
    from fastapi.responses import HTMLResponse
    return HTMLResponse(content=_STOREFRONT_HTML)


# ---------------------------------------------------------------------------
# Voice / NLU routes
# ---------------------------------------------------------------------------

@app.post("/api/voice/process")
async def voice_process(req: VoiceProcessRequest):
    """Parse natural-language voice input and return intent + action plan."""
    db = get_db()
    parsed = intent_router.parse_text(req.text)
    plan, response = business_agent.handle(parsed["intent"], parsed["entities"], db)
    return {
        "intent": parsed["intent"],
        "confidence": parsed["confidence"],
        "agent": parsed["agent"],
        "entities": parsed["entities"],
        "action_plan": plan.to_dict(),
        "response": response,
        "language": req.language,
    }


@app.post("/api/voice/confirm")
async def voice_confirm(req: VoiceConfirmRequest):
    """Execute a confirmed action plan."""
    db = get_db()
    plan = req.action_plan
    intent = plan.get("intent")
    entities = plan.get("entities", {})
    steps = plan.get("steps", [])
    results = []

    for step in steps:
        action = step.get("action")
        data = step.get("data", {})

        if action == "create_product":
            result = product_agent.create_product({**data, **entities}, db)
            results.append({"action": action, "result": result, "success": True})

        elif action == "update_stock":
            # Try to find product by name if no ID
            pid = data.get("product_id") or entities.get("product_id")
            if not pid:
                pname = entities.get("product_name", "")
                e = db.get_current_entrepreneur()
                if e:
                    prods = db.list_products(e["business_id"])
                    for p in prods:
                        if p["name"].lower() == pname.lower():
                            pid = p["id"]
                            break
            if pid:
                delta = int(entities.get("quantity", data.get("quantity", 0)))
                result = inventory_agent.update_stock(pid, delta, db)
            else:
                result = {"error": "Could not identify product to update stock"}
            results.append({"action": action, "result": result, "success": "error" not in result})

        elif action == "create_order":
            result = order_agent.create_order({**data, **entities}, db)
            results.append({"action": action, "result": result, "success": True})

        elif action == "update_order_status":
            oid = entities.get("order_id") or data.get("order_id")
            status = entities.get("order_status") or data.get("order_status", "")
            if oid:
                result = order_agent.update_status(oid, status, db)
                results.append({"action": action, "result": result, "success": "error" not in result})
            else:
                results.append({"action": action, "result": {"error": "No order ID"}, "success": False})

        elif action == "check_stock":
            alerts = inventory_agent.get_low_stock_alerts(db)
            results.append({"action": action, "result": {"alerts": alerts}, "success": True})

        elif action == "generate_promotion":
            pid = entities.get("product_id", "")
            poster = promotion_agent.generate_poster_data(pid, "festive", "Tamil", db)
            results.append({"action": action, "result": poster, "success": "error" not in poster})

        elif action == "get_insights":
            insights = insights_agent.generate_insights(db)
            results.append({"action": action, "result": insights, "success": True})

        else:
            results.append({"action": action, "result": {"message": "Action not recognised"}, "success": False})

    return {"intent": intent, "results": results, "executed": len(results)}


@app.post("/api/voice/execute")
async def voice_execute(payload: Dict[str, Any]):
    """Frontend-compatible alias for confirming and executing an action plan."""
    plan = payload.get("plan") or payload.get("action_plan") or payload
    if isinstance(plan, dict) and "backend_plan" in plan and isinstance(plan["backend_plan"], dict):
        plan = plan["backend_plan"]
    return await voice_confirm(VoiceConfirmRequest(action_plan=plan))


@app.post("/api/init-demo")
async def init_demo(payload: Dict[str, Any] = None):
    """Ensure demo entrepreneur profile is initialized and optionally updated."""
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if entrepreneur and payload:
        updates = {}
        if payload.get("name"):
            updates["name"] = payload["name"]
        if payload.get("businessType"):
            updates["business_type"] = payload["businessType"]
        if updates:
            entrepreneur = db.update_entrepreneur(entrepreneur["id"], updates)
    return {"status": "ok", "entrepreneur": entrepreneur}


@app.get("/api/dashboard/metrics")
async def dashboard_metrics():
    """Return summary metrics for the entrepreneur dashboard."""
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    biz_id = entrepreneur["business_id"]
    products = db.list_products(biz_id)
    orders = db.list_orders(biz_id)
    revenue = sum(o.get("amount", 0) for o in orders if o.get("status") != "cancelled")
    active_orders = sum(1 for o in orders if o.get("status") in ("new", "confirmed", "preparing", "ready"))
    low_stock = sum(1 for p in products if p.get("stock", 0) <= 5)
    return {
        "revenue": revenue,
        "ordersToday": active_orders or len(orders),
        "totalProducts": len(products),
        "lowStock": low_stock,
        "totalOrders": len(orders),
        "completedOrders": sum(1 for o in orders if o.get("status") == "delivered"),
        "enquiries": sum(1 for o in orders if o.get("status") in ("new", "confirmed", "preparing")),
    }


@app.get("/api/dashboard/activity")
async def dashboard_activity():
    """Return recent business activity feed."""
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    biz_id = entrepreneur["business_id"]
    orders = db.list_orders(biz_id)
    products = db.list_products(biz_id)
    activities = []
    for o in orders[:5]:
        activities.append({
            "type": "order",
            "message": f"Order from {o.get('customer_name', 'Customer')} for {o.get('quantity', 1)}x {o.get('product_name', 'item')} (₹{o.get('amount', 0)}) — {o.get('status', 'new')}",
            "timestamp": o.get("date", ""),
        })
    for p in products:
        if p.get("stock", 0) <= 5:
            activities.append({
                "type": "stock",
                "message": f"Low stock alert: {p.get('name')} has {p.get('stock', 0)} left",
                "timestamp": p.get("created_at", ""),
            })
    return {"activities": activities}


# ---------------------------------------------------------------------------
# Products
# ---------------------------------------------------------------------------

@app.get("/api/products")
async def list_products():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    return db.list_products(entrepreneur["business_id"])


@app.post("/api/products", status_code=201)
async def create_product(product: ProductCreate):
    db = get_db()
    result = product_agent.create_product(product.model_dump(), db)
    return result


@app.put("/api/products/{product_id}")
async def update_product(product_id: str, product: ProductUpdate):
    db = get_db()
    updates = {k: v for k, v in product.model_dump().items() if v is not None}
    result = db.update_product(product_id, updates)
    if not result:
        raise HTTPException(status_code=404, detail="Product not found")
    return result


@app.delete("/api/products/{product_id}")
async def delete_product(product_id: str):
    db = get_db()
    success = db.delete_product(product_id)
    if not success:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"deleted": True, "product_id": product_id}


# ---------------------------------------------------------------------------
# Orders
# ---------------------------------------------------------------------------

@app.get("/api/orders")
async def list_orders():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    orders = db.list_orders(entrepreneur["business_id"])
    return sorted(orders, key=lambda x: x.get("date", ""), reverse=True)


@app.post("/api/orders", status_code=201)
async def create_order(order: OrderCreate):
    db = get_db()
    result = order_agent.create_order(order.model_dump(), db)
    return result


@app.put("/api/orders/{order_id}/status")
async def update_order_status(order_id: str, body: OrderStatusUpdate):
    db = get_db()
    result = order_agent.update_status(order_id, body.status, db)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ---------------------------------------------------------------------------
# Inventory
# ---------------------------------------------------------------------------

@app.get("/api/inventory")
async def get_inventory():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    products = db.list_products(entrepreneur["business_id"])
    alerts = inventory_agent.get_low_stock_alerts(db)
    alert_ids = {a["product_id"] for a in alerts}
    inventory = []
    for p in products:
        inventory.append({
            **p,
            "low_stock": p["id"] in alert_ids,
            "stock_status": "critical" if p.get("stock", 0) == 0
            else ("low" if p["id"] in alert_ids else "ok"),
        })
    return {"products": inventory, "low_stock_alerts": alerts}


@app.put("/api/inventory/{product_id}")
async def update_inventory(product_id: str, body: InventoryUpdate):
    db = get_db()
    if body.stock is not None:
        result = inventory_agent.set_stock(product_id, body.stock, db)
    elif body.delta is not None:
        result = inventory_agent.update_stock(product_id, body.delta, db)
    else:
        raise HTTPException(status_code=400, detail="Provide 'stock' or 'delta'")
    if "error" in result:
        raise HTTPException(status_code=404, detail=result["error"])
    return result


# ---------------------------------------------------------------------------
# Customers
# ---------------------------------------------------------------------------

@app.get("/api/customers")
async def list_customers():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    return db.list_customers(entrepreneur["business_id"])


@app.post("/api/customers", status_code=201)
async def create_customer(customer: CustomerCreate):
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile")
    data = customer.model_dump()
    data["business_id"] = entrepreneur["business_id"]
    return db.create_customer(data)


# ---------------------------------------------------------------------------
# Promotions
# ---------------------------------------------------------------------------

@app.get("/api/promotions")
async def list_promotions():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    return db.list_promotions(entrepreneur["business_id"])


@app.post("/api/promotions/generate", status_code=201)
async def generate_promotion(req: PromotionGenerateRequest):
    db = get_db()
    prod = db.get_product(req.product_id)
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")
    content = product_agent.generate_promotional_content(prod)
    entrepreneur = db.get_current_entrepreneur()
    biz_id = entrepreneur["business_id"] if entrepreneur else ""
    promo = {
        "business_id": biz_id,
        "product_id": req.product_id,
        "product_name": prod.get("name"),
        "language": req.language,
        **content,
    }
    return db.create_promotion(promo)


@app.post("/api/promotions/poster")
async def generate_poster(req: PosterRequest):
    db = get_db()
    poster = promotion_agent.generate_poster_data(
        req.product_id, req.template, req.language, db
    )
    if "error" in poster:
        raise HTTPException(status_code=404, detail=poster["error"])
    return poster


# ---------------------------------------------------------------------------
# Insights
# ---------------------------------------------------------------------------

@app.get("/api/insights")
async def get_insights():
    db = get_db()
    return insights_agent.generate_insights(db)


# ---------------------------------------------------------------------------
# Entrepreneur profile
# ---------------------------------------------------------------------------

@app.get("/api/entrepreneur")
async def get_entrepreneur():
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    return entrepreneur


@app.put("/api/entrepreneur")
async def update_entrepreneur(body: EntrepreneurUpdate):
    db = get_db()
    entrepreneur = db.get_current_entrepreneur()
    if not entrepreneur:
        raise HTTPException(status_code=404, detail="No entrepreneur profile found")
    updates = {k: v for k, v in body.model_dump().items() if v is not None}
    result = db.update_entrepreneur(entrepreneur["id"], updates)
    return result


# ---------------------------------------------------------------------------
# Storefront (public buyer-facing)
# ---------------------------------------------------------------------------

@app.get("/api/storefront/{business_id}/products")
async def storefront_products(business_id: str):
    db = get_db()
    products = db.list_products(business_id)
    available = [p for p in products if p.get("available", True) and p.get("stock", 0) > 0]
    entrepreneur = None
    for e in db._data.get("entrepreneurs", {}).values():
        if e.get("business_id") == business_id:
            entrepreneur = e
            break
    business = {
        "id": business_id,
        "name": entrepreneur.get("business_name", "VAANI Store") if entrepreneur else "VAANI Store",
        "owner": entrepreneur.get("name", "Entrepreneur") if entrepreneur else "Entrepreneur",
        "type": entrepreneur.get("business_type", "Homemade Products") if entrepreneur else "Homemade Products",
        "character": entrepreneur.get("character", "meera") if entrepreneur else "meera",
        "location": entrepreneur.get("address", "India") if entrepreneur else "India",
    }
    return {"business": business, "products": available}


@app.post("/api/storefront/{business_id}/order", status_code=201)
async def storefront_order(business_id: str, req: StorefrontOrderRequest):
    db = get_db()
    # Validate availability
    availability = buyer_agent.check_availability(req.product_id, req.quantity, db)
    if not availability["available"]:
        raise HTTPException(status_code=400, detail=availability.get("reason", "Not available"))

    prod = db.get_product(req.product_id)
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")

    order_data = {
        "business_id": business_id,
        "customer_name": req.customer_name,
        "customer_phone": req.customer_phone,
        "product_id": req.product_id,
        "product_name": prod.get("name"),
        "quantity": req.quantity,
        "amount": prod.get("price", 0) * req.quantity,
        "notes": req.notes,
        "status": "new",
        "payment_status": "pending",
    }
    order = db.create_order(order_data)

    # Deduct stock
    inventory_agent.update_stock(req.product_id, -req.quantity, db)

    # Upsert customer
    existing = db.get_customer_by_phone(req.customer_phone, business_id)
    if existing:
        db.update_customer(existing["id"], {
            "total_orders": existing.get("total_orders", 0) + 1,
            "total_spent": existing.get("total_spent", 0) + order_data["amount"],
        })
    elif req.customer_phone:
        db.create_customer({
            "business_id": business_id,
            "name": req.customer_name,
            "phone": req.customer_phone,
            "total_orders": 1,
            "total_spent": order_data["amount"],
        })

    return order


@app.post("/api/storefront/{business_id}/inquiry")
async def storefront_inquiry(business_id: str, req: BuyerInquiry):
    db = get_db()
    pid = req.product_id
    if not pid:
        prods = [p for p in db.list_products(business_id) if p.get("available", True)]
        msg_lower = (req.message or "").lower()
        matched = next((p for p in prods if p["name"].lower() in msg_lower), None)
        if matched:
            pid = matched["id"]
        elif prods:
            pid = prods[0]["id"]
    response = buyer_agent.handle_inquiry(req.message, pid or "", db)
    return {"response": response, "business_id": business_id, "product_id": pid}


@app.post("/api/storefront/{business_id}/negotiate")
async def storefront_negotiate(business_id: str, req: NegotiateRequest):
    db = get_db()
    result = buyer_agent.negotiate_price(req.offered_price, req.product_id, db)
    return result


# ---------------------------------------------------------------------------
# Discovery
# ---------------------------------------------------------------------------

@app.get("/api/discovery")
async def discovery():
    db = get_db()
    return db.list_discovery_businesses()


# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------

@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "VAANI API", "version": "1.0.0"}


# ---------------------------------------------------------------------------
# Media Upload (Original Product Photos & Preparation Videos)
# ---------------------------------------------------------------------------

UPLOAD_DIR = STATIC_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif", "image/heic"}
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/webm", "video/quicktime", "video/ogg"}


@app.post("/api/media/upload")
async def upload_media(file: UploadFile = File(...)):
    content_type = (file.content_type or "").lower()
    is_image = content_type.startswith("image/") or content_type in ALLOWED_IMAGE_TYPES
    is_video = content_type.startswith("video/") or content_type in ALLOWED_VIDEO_TYPES
    if not (is_image or is_video):
        raise HTTPException(status_code=400, detail="Unsupported file type. Upload an image or video.")

    data = await file.read()
    max_bytes = (25 if is_video else 10) * 1024 * 1024
    if len(data) > max_bytes:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Max allowed is {'25MB' if is_video else '10MB'}.",
        )

    ext = Path(file.filename or "upload.bin").suffix.lower() or (".mp4" if is_video else ".jpg")
    safe_name = f"{uuid.uuid4().hex[:12]}{ext}"
    dest = UPLOAD_DIR / safe_name
    dest.write_bytes(data)

    return {
        "url": f"/static/uploads/{safe_name}",
        "media_type": "video" if is_video else "image",
        "size_bytes": len(data),
        "filename": file.filename or safe_name,
    }


# ---------------------------------------------------------------------------
# Food Hygiene & Preparation Checklist
# ---------------------------------------------------------------------------

DEFAULT_HYGIENE = {
    "items": {
        "clean_surface": False,
        "handwashing": False,
        "clean_utensils": False,
        "ingredient_storage": False,
        "safe_food_storage": False,
        "packaging_clean": False,
        "prep_date": False,
        "best_before": False,
        "allergen_disclosure": False,
    },
    "prep_date_value": "",
    "best_before_value": "",
    "allergen_notes": "",
    "updated_at": "",
}


@app.get("/api/hygiene")
async def get_hygiene():
    db = get_db()
    return db._data.get("hygiene", DEFAULT_HYGIENE)


@app.put("/api/hygiene")
async def update_hygiene(payload: Dict[str, Any]):
    db = get_db()
    current = db._data.get("hygiene", dict(DEFAULT_HYGIENE))
    if "items" in payload and isinstance(payload["items"], dict):
        current["items"] = {**DEFAULT_HYGIENE["items"], **payload["items"]}
    for k in ("prep_date_value", "best_before_value", "allergen_notes", "updated_at"):
        if k in payload:
            current[k] = payload[k]
    db._data["hygiene"] = current
    db._save()
    return current


# ---------------------------------------------------------------------------
# PWA Manifest & Service Worker (Root Scope)
# ---------------------------------------------------------------------------

@app.get("/manifest.json", include_in_schema=False)
async def pwa_manifest():
    return FileResponse(str(STATIC_DIR / "manifest.json"), media_type="application/manifest+json")


@app.get("/sw.js", include_in_schema=False)
async def pwa_sw():
    return FileResponse(str(STATIC_DIR / "sw.js"), media_type="application/javascript")


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return FileResponse(str(STATIC_DIR / "img" / "vaani-logo.png"), media_type="image/png")
