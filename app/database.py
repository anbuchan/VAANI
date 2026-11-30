"""
VAANI – JSON file-based database layer
Manages entrepreneurs, products, orders, customers and promotions.
"""
from __future__ import annotations

import json
import os
import uuid
from datetime import datetime, date
from pathlib import Path
from typing import Any, Dict, List, Optional

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
DB_FILE = DATA_DIR / "vaani.json"

DATA_DIR.mkdir(parents=True, exist_ok=True)

# ---------------------------------------------------------------------------
# Seed data
# ---------------------------------------------------------------------------

MEERA_ID = "entrepreneur-meera-001"
MEERA_BIZ_ID = "biz-meera-001"

PRODUCT_MURUKKU = "prod-murukku-001"
PRODUCT_MIXTURE = "prod-mixture-001"
PRODUCT_ADHIRASAM = "prod-adhirasam-001"

CUST_PRIYA = "cust-priya-001"
CUST_DEEPA = "cust-deepa-001"
CUST_KAVITHA = "cust-kavitha-001"


def _today() -> str:
    return date.today().isoformat()


def _now() -> str:
    return datetime.utcnow().isoformat() + "Z"


SEED_DATA: Dict[str, Any] = {
    "entrepreneurs": {
        MEERA_ID: {
            "id": MEERA_ID,
            "business_id": MEERA_BIZ_ID,
            "name": "Meera",
            "business_name": "Meera Homemade Snacks",
            "business_type": "Homemade Food",
            "language": "Tamil",
            "character": "meera",
            "phone": "+91-9876543210",
            "email": "meera@example.com",
            "address": "Chennai, Tamil Nadu",
            "opted_in_discovery": True,
            "created_at": "2024-01-01T00:00:00Z",
        }
    },
    "products": {
        PRODUCT_MURUKKU: {
            "id": PRODUCT_MURUKKU,
            "business_id": MEERA_BIZ_ID,
            "name": "Murukku",
            "description": "Crispy, golden chakli made with rice flour and roasted gram. A classic South Indian snack.",
            "category": "Snacks",
            "price": 150,
            "min_price": 130,
            "stock": 30,
            "unit": "box",
            "image": "/static/images/murukku.jpg",
            "available": True,
            "created_at": "2024-01-10T00:00:00Z",
        },
        PRODUCT_MIXTURE: {
            "id": PRODUCT_MIXTURE,
            "business_id": MEERA_BIZ_ID,
            "name": "Mixture",
            "description": "A delicious blend of fried gram, peanuts, curry leaves and spices. Perfect tea-time snack.",
            "category": "Snacks",
            "price": 120,
            "min_price": 100,
            "stock": 20,
            "unit": "packet",
            "image": "/static/images/mixture.jpg",
            "available": True,
            "created_at": "2024-01-10T00:00:00Z",
        },
        PRODUCT_ADHIRASAM: {
            "id": PRODUCT_ADHIRASAM,
            "business_id": MEERA_BIZ_ID,
            "name": "Adhirasam",
            "description": "Traditional Tamil sweet made with raw rice and jaggery. Deep fried to golden perfection.",
            "category": "Sweets",
            "price": 180,
            "min_price": 160,
            "stock": 15,
            "unit": "box",
            "image": "/static/images/adhirasam.jpg",
            "available": True,
            "created_at": "2024-01-10T00:00:00Z",
        },
    },
    "orders": {
        "order-001": {
            "id": "order-001",
            "business_id": MEERA_BIZ_ID,
            "customer_name": "Priya Sharma",
            "customer_phone": "+91-9876500001",
            "product_id": PRODUCT_MURUKKU,
            "product_name": "Murukku",
            "quantity": 2,
            "amount": 300,
            "status": "delivered",
            "payment_status": "paid",
            "date": "2024-11-20",
            "notes": "",
        },
        "order-002": {
            "id": "order-002",
            "business_id": MEERA_BIZ_ID,
            "customer_name": "Deepa Krishnan",
            "customer_phone": "+91-9876500002",
            "product_id": PRODUCT_MIXTURE,
            "product_name": "Mixture",
            "quantity": 3,
            "amount": 360,
            "status": "preparing",
            "payment_status": "pending",
            "date": "2024-11-25",
            "notes": "Less spicy please",
        },
        "order-003": {
            "id": "order-003",
            "business_id": MEERA_BIZ_ID,
            "customer_name": "Kavitha Rajan",
            "customer_phone": "+91-9876500003",
            "product_id": PRODUCT_ADHIRASAM,
            "product_name": "Adhirasam",
            "quantity": 1,
            "amount": 180,
            "status": "new",
            "payment_status": "pending",
            "date": "2024-11-28",
            "notes": "",
        },
        "order-004": {
            "id": "order-004",
            "business_id": MEERA_BIZ_ID,
            "customer_name": "Priya Sharma",
            "customer_phone": "+91-9876500001",
            "product_id": PRODUCT_MIXTURE,
            "product_name": "Mixture",
            "quantity": 2,
            "amount": 240,
            "status": "confirmed",
            "payment_status": "paid",
            "date": "2024-11-26",
            "notes": "",
        },
        "order-005": {
            "id": "order-005",
            "business_id": MEERA_BIZ_ID,
            "customer_name": "Deepa Krishnan",
            "customer_phone": "+91-9876500002",
            "product_id": PRODUCT_MURUKKU,
            "product_name": "Murukku",
            "quantity": 1,
            "amount": 150,
            "status": "delivered",
            "payment_status": "paid",
            "date": "2024-11-22",
            "notes": "",
        },
    },
    "customers": {
        CUST_PRIYA: {
            "id": CUST_PRIYA,
            "business_id": MEERA_BIZ_ID,
            "name": "Priya Sharma",
            "phone": "+91-9876500001",
            "email": "",
            "total_orders": 2,
            "total_spent": 450,
            "created_at": "2024-11-20T00:00:00Z",
        },
        CUST_DEEPA: {
            "id": CUST_DEEPA,
            "business_id": MEERA_BIZ_ID,
            "name": "Deepa Krishnan",
            "phone": "+91-9876500002",
            "email": "",
            "total_orders": 2,
            "total_spent": 510,
            "created_at": "2024-11-22T00:00:00Z",
        },
        CUST_KAVITHA: {
            "id": CUST_KAVITHA,
            "business_id": MEERA_BIZ_ID,
            "name": "Kavitha Rajan",
            "phone": "+91-9876500003",
            "email": "",
            "total_orders": 1,
            "total_spent": 180,
            "created_at": "2024-11-28T00:00:00Z",
        },
    },
    "promotions": {},
    "current_entrepreneur_id": MEERA_ID,
}


# ---------------------------------------------------------------------------
# DatabaseManager
# ---------------------------------------------------------------------------

class DatabaseManager:
    """Simple JSON-file-backed CRUD manager for VAANI data."""

    def __init__(self, db_path: Path = DB_FILE):
        self.db_path = db_path
        self._data: Dict[str, Any] = {}
        self._load()

    # ------------------------------------------------------------------
    # Internal I/O
    # ------------------------------------------------------------------

    def _load(self) -> None:
        if self.db_path.exists():
            with open(self.db_path, "r", encoding="utf-8") as f:
                self._data = json.load(f)
        else:
            self._data = SEED_DATA.copy()
            self._save()

    def _save(self) -> None:
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        with open(self.db_path, "w", encoding="utf-8") as f:
            json.dump(self._data, f, indent=2, ensure_ascii=False)

    # ------------------------------------------------------------------
    # Entrepreneur
    # ------------------------------------------------------------------

    def get_current_entrepreneur(self) -> Optional[Dict]:
        eid = self._data.get("current_entrepreneur_id")
        if eid:
            return self._data["entrepreneurs"].get(eid)
        return None

    def get_entrepreneur_by_business(self, business_id: str) -> Optional[Dict]:
        for e in self._data["entrepreneurs"].values():
            if e.get("business_id") == business_id:
                return e
        return None

    def update_entrepreneur(self, entrepreneur_id: str, updates: Dict) -> Optional[Dict]:
        rec = self._data["entrepreneurs"].get(entrepreneur_id)
        if not rec:
            return None
        rec.update(updates)
        self._save()
        return rec

    # ------------------------------------------------------------------
    # Products
    # ------------------------------------------------------------------

    def list_products(self, business_id: str) -> List[Dict]:
        return [p for p in self._data["products"].values() if p["business_id"] == business_id]

    def get_product(self, product_id: str) -> Optional[Dict]:
        return self._data["products"].get(product_id)

    def create_product(self, data: Dict) -> Dict:
        pid = data.get("id") or f"prod-{uuid.uuid4().hex[:8]}"
        data["id"] = pid
        data.setdefault("created_at", _now())
        data.setdefault("available", True)
        data.setdefault("image", "")
        data.setdefault("video_url", "")
        self._data["products"][pid] = data
        self._save()
        return data

    def update_product(self, product_id: str, updates: Dict) -> Optional[Dict]:
        prod = self._data["products"].get(product_id)
        if not prod:
            return None
        prod.update(updates)
        self._save()
        return prod

    def delete_product(self, product_id: str) -> bool:
        if product_id in self._data["products"]:
            del self._data["products"][product_id]
            self._save()
            return True
        return False

    # ------------------------------------------------------------------
    # Orders
    # ------------------------------------------------------------------

    def list_orders(self, business_id: str) -> List[Dict]:
        return [o for o in self._data["orders"].values() if o["business_id"] == business_id]

    def get_order(self, order_id: str) -> Optional[Dict]:
        return self._data["orders"].get(order_id)

    def create_order(self, data: Dict) -> Dict:
        oid = data.get("id") or f"order-{uuid.uuid4().hex[:8]}"
        data["id"] = oid
        data.setdefault("date", _today())
        data.setdefault("status", "new")
        data.setdefault("payment_status", "pending")
        data.setdefault("notes", "")
        self._data["orders"][oid] = data
        self._save()
        return data

    def update_order(self, order_id: str, updates: Dict) -> Optional[Dict]:
        order = self._data["orders"].get(order_id)
        if not order:
            return None
        order.update(updates)
        self._save()
        return order

    # ------------------------------------------------------------------
    # Customers
    # ------------------------------------------------------------------

    def list_customers(self, business_id: str) -> List[Dict]:
        return [c for c in self._data["customers"].values() if c["business_id"] == business_id]

    def get_customer_by_phone(self, phone: str, business_id: str) -> Optional[Dict]:
        for c in self._data["customers"].values():
            if c["phone"] == phone and c["business_id"] == business_id:
                return c
        return None

    def create_customer(self, data: Dict) -> Dict:
        cid = data.get("id") or f"cust-{uuid.uuid4().hex[:8]}"
        data["id"] = cid
        data.setdefault("created_at", _now())
        data.setdefault("total_orders", 0)
        data.setdefault("total_spent", 0)
        self._data["customers"][cid] = data
        self._save()
        return data

    def update_customer(self, customer_id: str, updates: Dict) -> Optional[Dict]:
        cust = self._data["customers"].get(customer_id)
        if not cust:
            return None
        cust.update(updates)
        self._save()
        return cust

    # ------------------------------------------------------------------
    # Promotions
    # ------------------------------------------------------------------

    def list_promotions(self, business_id: str) -> List[Dict]:
        return [p for p in self._data["promotions"].values() if p.get("business_id") == business_id]

    def create_promotion(self, data: Dict) -> Dict:
        pid = data.get("id") or f"promo-{uuid.uuid4().hex[:8]}"
        data["id"] = pid
        data.setdefault("created_at", _now())
        self._data["promotions"][pid] = data
        self._save()
        return data

    # ------------------------------------------------------------------
    # Discovery
    # ------------------------------------------------------------------

    def list_discovery_businesses(self) -> List[Dict]:
        result = []
        for e in self._data["entrepreneurs"].values():
            if e.get("opted_in_discovery"):
                products = self.list_products(e["business_id"])
                result.append({
                    "business_id": e["business_id"],
                    "business_name": e["business_name"],
                    "business_type": e["business_type"],
                    "entrepreneur_name": e["name"],
                    "owner_name": e["name"],
                    "location": e.get("address", "India"),
                    "product_count": len(products),
                    "top_products": [{"name": p["name"], "price": p["price"]} for p in products[:3]],
                })
        return result


# Singleton
_db: Optional[DatabaseManager] = None


def get_db() -> DatabaseManager:
    global _db
    if _db is None:
        _db = DatabaseManager()
    return _db
