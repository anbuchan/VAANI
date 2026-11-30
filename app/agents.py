"""
VAANI – Agentic AI modules (no external API keys required)
All intelligence is local: keyword matching + template-based generation.
"""
from __future__ import annotations

import re
import uuid
from datetime import datetime, date
from typing import Any, Dict, List, Optional, Tuple

from .database import DatabaseManager

# ===========================================================================
# Intent constants
# ===========================================================================

class Intent:
    ADD_PRODUCT = "ADD_PRODUCT"
    UPDATE_INVENTORY = "UPDATE_INVENTORY"
    CREATE_ORDER = "CREATE_ORDER"
    UPDATE_ORDER_STATUS = "UPDATE_ORDER_STATUS"
    CHECK_STOCK = "CHECK_STOCK"
    GENERATE_PROMOTION = "GENERATE_PROMOTION"
    GET_INSIGHTS = "GET_INSIGHTS"
    GREET = "GREET"
    UNKNOWN = "UNKNOWN"


# ===========================================================================
# IntentRouter
# ===========================================================================

class IntentRouter:
    """
    Rule-based NLU router supporting English and Tamil/Hindi keyword mixing.
    Returns: {intent, entities, agent, confidence}
    """

    # --- keyword maps -------------------------------------------------------
    GREET_KEYWORDS = [
        "hello", "hi", "hey", "vanakkam", "namaste", "namaskar",
        "good morning", "good evening", "allo", "hii",
    ]
    ADD_KEYWORDS = [
        "add", "new product", "create product", "list product",
        "pudhu", "new item", "add item", "register product",
        "add product", "naan add pannanum",
    ]
    INVENTORY_KEYWORDS = [
        "stock", "inventory", "update stock", "change stock", "quantity",
        "left", "remaining", "how many", "tiruppam", "stock update",
        "add stock", "remove stock", "sold out", "out of stock",
    ]
    ORDER_CREATE_KEYWORDS = [
        "order", "new order", "create order", "place order",
        "customer order", "wants to buy", "buying", "otar", "book",
    ]
    ORDER_STATUS_KEYWORDS = [
        "status", "update order", "delivered", "preparing", "confirmed",
        "ready", "packed", "shipped", "cancel", "done order",
        "order ready", "pakettu", "deliver",
    ]
    STOCK_CHECK_KEYWORDS = [
        "check stock", "stock kku", "how much stock", "available",
        "is it available", "do you have", "stock check", "low stock",
        "alert", "running out",
    ]
    PROMO_KEYWORDS = [
        "promotion", "promote", "poster", "advertise", "advertisement", "share",
        "social media", "whatsapp", "instagram", "offer", "discount",
        "sale", "promo", "generate promotion", "create a promotion", "marketing",
        "விளம்பரம்", "போஸ்டர்", "प्रमोशन", "पोस्टर", "विज्ञापन",
        "ಪ್ರಚಾರ", "പരസ്യം", "ప్రచారం",
    ]
    STOREFRONT_KEYWORDS = [
        "open storefront", "open my store", "view store", "show store", "customer store",
        "storefront", "my shop", "கடை", "स्टोर", "दुकान",
    ]
    LANGUAGE_KEYWORDS = [
        "change language", "switch to", "speak in", "language to",
        "தமிழ்", "tamil", "hindi", "हिंदी", "kannada", "ಕನ್ನಡ",
        "malayalam", "മലയാളം", "telugu", "తెలుగు", "english",
    ]
    INSIGHTS_KEYWORDS = [
        "insight", "report", "analysis", "earnings", "revenue",
        "profit", "how much", "sales", "best seller", "top product",
        "income", "summary", "performance",
    ]

    # --- entity patterns ----------------------------------------------------
    PRICE_PATTERN = re.compile(r"(?:rs\.?|₹|inr)?\s*(\d+(?:\.\d{1,2})?)", re.IGNORECASE)
    QTY_PATTERN = re.compile(r"(\d+)\s*(?:units?|pieces?|boxes?|packets?|pcs?|nos?\.?|kg|gm|gram)?", re.IGNORECASE)
    PHONE_PATTERN = re.compile(r"(?:\+91[-\s]?)?[6-9]\d{9}")
    MIN_PRICE_KEYWORDS = ["minimum", "min", "atleast", "at least", "lowest", "kam se kam", "kamse"]

    def parse_text(self, text: str) -> Dict[str, Any]:
        lower = text.lower().strip()
        intent = self._detect_intent(lower)
        entities = self._extract_entities(text, lower, intent)
        agent = self._route_agent(intent)
        return {
            "intent": intent,
            "entities": entities,
            "agent": agent,
            "confidence": self._confidence(lower, intent),
            "raw_text": text,
        }

    def _detect_intent(self, lower: str) -> str:
        def matches(keywords: List[str]) -> bool:
            return any(k in lower for k in keywords)

        if matches(self.GREET_KEYWORDS) and len(lower.split()) <= 5:
            return Intent.GREET
        if matches(self.PROMO_KEYWORDS):
            return Intent.GENERATE_PROMOTION
        if matches(self.INSIGHTS_KEYWORDS):
            return Intent.GET_INSIGHTS
        # Product listing / stock-with-price statements like "I have 30 boxes of murukku ready at ₹150 each"
        has_price_or_unit = bool(
            re.search(r"(?:₹|rs\.?|rupees|below|minimum|boxes?|packets?|pieces?|kg)", lower)
        )
        if has_price_or_unit and not ("order" in lower and "status" in lower):
            if any(w in lower for w in ["have", "add", "new", "ready", "sell", "create", "list"]):
                return Intent.ADD_PRODUCT
        if matches(self.ORDER_STATUS_KEYWORDS) and ("order" in lower or "ready" not in lower):
            return Intent.UPDATE_ORDER_STATUS
        if matches(self.ORDER_CREATE_KEYWORDS):
            return Intent.CREATE_ORDER
        if matches(self.STOCK_CHECK_KEYWORDS):
            return Intent.CHECK_STOCK
        if matches(self.INVENTORY_KEYWORDS):
            return Intent.UPDATE_INVENTORY
        if matches(self.ADD_KEYWORDS):
            return Intent.ADD_PRODUCT
        return Intent.UNKNOWN

    def _extract_entities(self, text: str, lower: str, intent: str) -> Dict[str, Any]:
        entities: Dict[str, Any] = {}

        # 1. Quantity with explicit unit first (so "30 boxes" is never confused with price)
        qty_with_unit = re.search(
            r"(\d+)\s*(?:units?|pieces?|boxes?|packets?|pcs?|nos?\.?|kg|gm|gram|jars?|bottles?)",
            lower,
        )
        if qty_with_unit:
            entities["quantity"] = int(qty_with_unit.group(1))

        # 2. Minimum price ("below 130", "minimum ₹130", "min 130")
        min_match = re.search(
            r"(?:below|minimum|min|at\s*least|under|lowest|kam se kam)\s*(?:rs\.?|₹|inr)?\s*(\d+(?:\.\d{1,2})?)",
            lower,
        )
        if min_match:
            entities["min_price"] = float(min_match.group(1))

        # 3. Selling price ("₹150", "Rs 150", "150 rupees", "150 each")
        price_matches = re.findall(
            r"(?:₹|rs\.?|inr)\s*(\d+(?:\.\d{1,2})?)|(\d+(?:\.\d{1,2})?)\s*(?:rupees|rs\.?|each)",
            lower,
        )
        for m in price_matches:
            val = float(m[0] or m[1])
            if entities.get("min_price") is not None and val == entities["min_price"]:
                continue
            if entities.get("quantity") is not None and val == entities["quantity"]:
                continue
            entities["price"] = val
            break

        # Fallback quantity if not yet found
        if "quantity" not in entities:
            quantities = [
                int(m.group(1))
                for m in self.QTY_PATTERN.finditer(text)
                if int(m.group(1)) != int(entities.get("price", -1))
                and int(m.group(1)) != int(entities.get("min_price", -1))
            ]
            if quantities:
                entities["quantity"] = quantities[0]

        # Phone
        phone_match = self.PHONE_PATTERN.search(text)
        if phone_match:
            entities["customer_phone"] = phone_match.group()

        # Product name extraction heuristics
        product_name = self._extract_product_name(lower, intent)
        if product_name:
            entities["product_name"] = product_name

        # Customer name heuristics
        customer_name = self._extract_customer_name(text)
        if customer_name:
            entities["customer_name"] = customer_name

        # Order status
        for status in ["delivered", "preparing", "confirmed", "new", "cancelled", "packed", "shipped"]:
            if status in lower:
                entities["order_status"] = status
                break

        return entities

    def _extract_product_name(self, lower: str, intent: str) -> Optional[str]:
        multilingual_map = {
            "முறுக்கு": "Murukku", "मुरुक्कु": "Murukku",
            "அதிரசம்": "Adhirasam", "अधिरसम": "Adhirasam",
            "மிக்சர்": "Mixture", "मिक्सचर": "Mixture",
            "தட்டை": "Thattai", "सीடை": "Seedai",
        }
        for native, eng in multilingual_map.items():
            if native in lower:
                return eng
        known_products = ["murukku", "mixture", "adhirasam", "thattai", "seedai",
                          "ladoo", "halwa", "pickle", "chutney", "rice", "sambar",
                          "rasam", "idly", "dosa", "appalam", "papad", "chips"]
        for pname in known_products:
            if pname in lower:
                return pname.capitalize()
        # Generic: word after "product" / "item" / "add"
        m = re.search(r"(?:add|new|product|item)\s+([a-z]+(?:\s[a-z]+)?)", lower)
        if m:
            return m.group(1).strip().title()
        return None

    def _extract_customer_name(self, text: str) -> Optional[str]:
        m = re.search(r"(?:customer|from|by|for)\s+([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)", text)
        if m:
            return m.group(1)
        return None

    def _route_agent(self, intent: str) -> str:
        mapping = {
            Intent.ADD_PRODUCT: "ProductAgent",
            Intent.UPDATE_INVENTORY: "InventoryAgent",
            Intent.CREATE_ORDER: "OrderAgent",
            Intent.UPDATE_ORDER_STATUS: "OrderAgent",
            Intent.CHECK_STOCK: "InventoryAgent",
            Intent.GENERATE_PROMOTION: "PromotionAgent",
            Intent.GET_INSIGHTS: "InsightsAgent",
            Intent.GREET: "BusinessAgent",
            Intent.UNKNOWN: "BusinessAgent",
        }
        return mapping.get(intent, "BusinessAgent")

    def _confidence(self, lower: str, intent: str) -> float:
        if intent == Intent.UNKNOWN:
            return 0.3
        if intent == Intent.GREET:
            return 0.95
        return 0.80


# ===========================================================================
# ActionPlan
# ===========================================================================

class ActionPlan:
    def __init__(self, intent: str, steps: List[Dict], requires_confirmation: bool = False,
                 entities: Optional[Dict] = None):
        self.intent = intent
        self.steps = steps
        self.requires_confirmation = requires_confirmation
        self.entities = entities or {}

    def to_dict(self) -> Dict:
        return {
            "intent": self.intent,
            "steps": self.steps,
            "requires_confirmation": self.requires_confirmation,
            "entities": self.entities,
        }


# ===========================================================================
# BusinessAgent
# ===========================================================================

class BusinessAgent:
    """Top-level orchestrator that creates ActionPlans."""

    GREET_RESPONSES = [
        "Vanakkam! 🙏 I'm VAANI, your AI business partner. How can I help you today?",
        "Hello! Ready to help you manage your business. What would you like to do?",
        "Hi there! I can help you add products, track orders, check stock and more. What do you need?",
    ]

    def handle(self, intent: str, entities: Dict, db: DatabaseManager) -> Tuple[ActionPlan, str]:
        entrepreneur = db.get_current_entrepreneur()
        biz_name = entrepreneur["business_name"] if entrepreneur else "your business"

        if intent == Intent.GREET:
            response = self.GREET_RESPONSES[0]
            plan = ActionPlan(intent, [], requires_confirmation=False, entities=entities)
            return plan, response

        if intent == Intent.ADD_PRODUCT:
            steps = [{"action": "create_product", "data": entities, "description": "Create new product"}]
            needs_confirm = bool(entities.get("product_name"))
            response = self._describe_add(entities)
            plan = ActionPlan(intent, steps, requires_confirmation=needs_confirm, entities=entities)
            return plan, response

        if intent == Intent.UPDATE_INVENTORY:
            steps = [{"action": "update_stock", "data": entities, "description": "Update inventory"}]
            response = self._describe_inventory(entities)
            plan = ActionPlan(intent, steps, requires_confirmation=True, entities=entities)
            return plan, response

        if intent == Intent.CREATE_ORDER:
            steps = [{"action": "create_order", "data": entities, "description": "Create new order"}]
            response = self._describe_order(entities)
            plan = ActionPlan(intent, steps, requires_confirmation=True, entities=entities)
            return plan, response

        if intent == Intent.UPDATE_ORDER_STATUS:
            steps = [{"action": "update_order_status", "data": entities, "description": "Update order status"}]
            response = f"I'll update the order status to '{entities.get('order_status', 'unknown')}'. Shall I proceed?"
            plan = ActionPlan(intent, steps, requires_confirmation=True, entities=entities)
            return plan, response

        if intent == Intent.CHECK_STOCK:
            steps = [{"action": "check_stock", "data": entities, "description": "Check inventory levels"}]
            response = "Let me check your stock levels right away!"
            plan = ActionPlan(intent, steps, requires_confirmation=False, entities=entities)
            return plan, response

        if intent == Intent.GENERATE_PROMOTION:
            steps = [{"action": "generate_promotion", "data": entities, "description": "Generate promotional content"}]
            response = "I'll create a beautiful promotion for you! Which product would you like to promote?"
            plan = ActionPlan(intent, steps, requires_confirmation=False, entities=entities)
            return plan, response

        if intent == Intent.GET_INSIGHTS:
            steps = [{"action": "get_insights", "data": {}, "description": "Generate business insights"}]
            response = f"Generating business insights for {biz_name}..."
            plan = ActionPlan(intent, steps, requires_confirmation=False, entities=entities)
            return plan, response

        # UNKNOWN
        response = ("I'm not sure I understood that. You can say things like:\n"
                    "• 'Add Murukku for ₹150'\n"
                    "• 'Order from Priya for 2 Murukku'\n"
                    "• 'Check my stock'\n"
                    "• 'Generate promotion for Mixture'\n"
                    "• 'Show me my business insights'")
        plan = ActionPlan(intent, [], requires_confirmation=False, entities=entities)
        return plan, response

    def _describe_add(self, e: Dict) -> str:
        name = e.get("product_name", "new product")
        price = e.get("price")
        qty = e.get("quantity")
        parts = [f"I'll add **{name}**"]
        if price:
            parts.append(f"at ₹{int(price)}")
        if qty:
            parts.append(f"with {qty} units in stock")
        return " ".join(parts) + ". Shall I confirm?"

    def _describe_inventory(self, e: Dict) -> str:
        name = e.get("product_name", "the product")
        qty = e.get("quantity")
        if qty:
            return f"I'll update **{name}** stock by {qty} units. Confirm?"
        return f"I'll update the inventory for **{name}**. Please provide the new quantity."

    def _describe_order(self, e: Dict) -> str:
        customer = e.get("customer_name", "customer")
        product = e.get("product_name", "product")
        qty = e.get("quantity", 1)
        return f"Creating order for **{customer}** – {qty}x {product}. Confirm?"


# ===========================================================================
# ProductAgent
# ===========================================================================

DESCRIPTION_TEMPLATES = {
    "Snacks": "A delightful {name} made with love at home. Perfectly crunchy and flavourful.",
    "Sweets": "Traditional homemade {name} crafted with authentic recipes passed down generations.",
    "Pickles": "Tangy and spicy homemade {name} prepared with fresh ingredients and no preservatives.",
    "Beverages": "Refreshing homemade {name} made fresh daily with natural ingredients.",
    "default": "Quality homemade {name} prepared with care and the finest ingredients.",
}


class ProductAgent:
    def create_product(self, data: Dict, db: DatabaseManager) -> Dict:
        entrepreneur = db.get_current_entrepreneur()
        business_id = entrepreneur["business_id"] if entrepreneur else "biz-unknown"
        product_data = {
            "business_id": business_id,
            "name": data.get("product_name") or data.get("name", "New Product"),
            "description": data.get("description") or "",
            "category": data.get("category", "Snacks"),
            "price": float(data.get("price", 0)),
            "min_price": float(data.get("min_price", 0)),
            "stock": int(data.get("quantity") or data.get("stock", 0)),
            "unit": data.get("unit", "unit"),
            "image": data.get("image", ""),
            "video_url": data.get("video_url", ""),
            "available": True,
        }
        if not product_data["description"]:
            product_data["description"] = self.generate_description(product_data)
        return db.create_product(product_data)

    def generate_description(self, product: Dict) -> str:
        category = product.get("category", "default")
        template = DESCRIPTION_TEMPLATES.get(category, DESCRIPTION_TEMPLATES["default"])
        return template.format(name=product.get("name", "product"))

    def generate_promotional_content(self, product: Dict) -> Dict:
        name = product.get("name", "Product")
        price = product.get("price", 0)
        desc = product.get("description", "")
        return {
            "headline": f"🌟 Fresh {name} – Now Available!",
            "subheadline": f"Only ₹{int(price)} per unit",
            "body": desc,
            "cta": "Order now! WhatsApp us for home delivery 🚚",
            "hashtags": f"#HomeMade #{name.replace(' ','')} #FreshFood #HomeDelivery #IndianFood",
            "emoji_highlight": "✨🏠👩‍🍳",
        }


# ===========================================================================
# InventoryAgent
# ===========================================================================

class InventoryAgent:
    LOW_STOCK_THRESHOLD = 5

    def check_stock(self, product_id: str, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"error": f"Product {product_id} not found"}
        stock = prod.get("stock", 0)
        return {
            "product_id": product_id,
            "product_name": prod.get("name"),
            "stock": stock,
            "unit": prod.get("unit", "unit"),
            "available": prod.get("available", True),
            "low_stock": stock <= self.LOW_STOCK_THRESHOLD,
            "status": "low" if stock <= self.LOW_STOCK_THRESHOLD else ("out" if stock == 0 else "ok"),
        }

    def update_stock(self, product_id: str, delta: int, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"error": f"Product {product_id} not found"}
        current = prod.get("stock", 0)
        new_stock = max(0, current + delta)  # never negative
        updated = db.update_product(product_id, {"stock": new_stock})
        return {
            "product_id": product_id,
            "product_name": prod.get("name"),
            "previous_stock": current,
            "new_stock": new_stock,
            "delta": delta,
        }

    def set_stock(self, product_id: str, quantity: int, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"error": f"Product {product_id} not found"}
        new_stock = max(0, quantity)
        db.update_product(product_id, {"stock": new_stock})
        return {"product_id": product_id, "new_stock": new_stock}

    def get_low_stock_alerts(self, db: DatabaseManager) -> List[Dict]:
        entrepreneur = db.get_current_entrepreneur()
        if not entrepreneur:
            return []
        products = db.list_products(entrepreneur["business_id"])
        alerts = []
        for p in products:
            stock = p.get("stock", 0)
            if stock <= self.LOW_STOCK_THRESHOLD:
                alerts.append({
                    "product_id": p["id"],
                    "product_name": p["name"],
                    "stock": stock,
                    "severity": "critical" if stock == 0 else "warning",
                })
        return alerts


# ===========================================================================
# OrderAgent
# ===========================================================================

VALID_STATUSES = ["new", "confirmed", "preparing", "packed", "shipped", "delivered", "cancelled"]


class OrderAgent:
    def create_order(self, data: Dict, db: DatabaseManager) -> Dict:
        entrepreneur = db.get_current_entrepreneur()
        business_id = entrepreneur["business_id"] if entrepreneur else "biz-unknown"

        product_id = data.get("product_id")
        product_name = data.get("product_name", "")
        quantity = int(data.get("quantity", 1))
        price = float(data.get("price", 0))

        # Resolve product
        if product_id:
            prod = db.get_product(product_id)
            if prod:
                price = price or prod.get("price", 0)
                product_name = product_name or prod.get("name", "")

        order_data = {
            "business_id": business_id,
            "customer_name": data.get("customer_name", ""),
            "customer_phone": data.get("customer_phone", ""),
            "product_id": product_id or "",
            "product_name": product_name,
            "quantity": quantity,
            "amount": float(data.get("amount", price * quantity)),
            "status": "new",
            "payment_status": data.get("payment_status", "pending"),
            "notes": data.get("notes", ""),
            "date": date.today().isoformat(),
        }
        return db.create_order(order_data)

    def update_status(self, order_id: str, status: str, db: DatabaseManager) -> Dict:
        if status not in VALID_STATUSES:
            return {"error": f"Invalid status '{status}'. Valid: {VALID_STATUSES}"}
        order = db.update_order(order_id, {"status": status})
        if not order:
            return {"error": f"Order {order_id} not found"}
        return order

    def get_order_summary(self, db: DatabaseManager) -> Dict:
        entrepreneur = db.get_current_entrepreneur()
        if not entrepreneur:
            return {}
        orders = db.list_orders(entrepreneur["business_id"])
        total = sum(o.get("amount", 0) for o in orders)
        by_status: Dict[str, int] = {}
        for o in orders:
            s = o.get("status", "unknown")
            by_status[s] = by_status.get(s, 0) + 1
        return {
            "total_orders": len(orders),
            "total_revenue": total,
            "by_status": by_status,
            "recent_orders": sorted(orders, key=lambda x: x.get("date", ""), reverse=True)[:5],
        }


# ===========================================================================
# BuyerAgent
# ===========================================================================

class BuyerAgent:
    """Handles storefront buyer interactions."""

    def handle_inquiry(self, message: str, product_id: str, db: DatabaseManager) -> str:
        prod = db.get_product(product_id)
        if not prod:
            return "Sorry, this product is not available right now."
        lower = message.lower()

        # Check for price negotiation ("can you give for ₹110", "110 rupees", "offer 110")
        neg_match = re.search(
            r"(?:give|for|offer|at|rs\.?|₹|rupees|discount|less|lower|cheap).*?(\d+(?:\.\d{1,2})?)|(\d+(?:\.\d{1,2})?)\s*(?:rs\.?|₹|rupees)",
            lower,
        )
        if neg_match:
            offered = float(neg_match.group(1) or neg_match.group(2))
            neg_res = self.negotiate_price(offered, product_id, db)
            return neg_res["message"]

        if any(k in lower for k in ["price", "cost", "how much", "rate", "kitna"]):
            return (f"**{prod['name']}** is priced at ₹{int(prod['price'])} per {prod.get('unit', 'unit')}. "
                    f"We offer bulk discounts – contact us for details!")
        if any(k in lower for k in ["available", "stock", "in stock", "do you have", "hai kya"]):
            stock = prod.get("stock", 0)
            if stock > 0:
                return f"Yes! **{prod['name']}** is available. We have {stock} {prod.get('unit', 'units')} in stock."
            return f"Sorry, **{prod['name']}** is currently out of stock. Please check back soon!"
        if any(k in lower for k in ["delivery", "deliver", "ship", "home delivery"]):
            return "Yes, we offer home delivery! 🚚 Delivery charges may apply depending on your location."
        if any(k in lower for k in ["ingredient", "made of", "material", "contains", "kya hai"]):
            return f"**{prod['name']}**: {prod.get('description', 'Made with finest ingredients.')}"
        # Default
        return (f"Thank you for your interest in **{prod['name']}**! "
                f"It's available at ₹{int(prod['price'])} per {prod.get('unit', 'unit')}. "
                f"Feel free to place an order or ask any questions! 😊")

    def negotiate_price(self, offered_price: float, product_id: str, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"accepted": False, "message": "Product not found", "counter_price": None}
        min_price = float(prod.get("min_price", prod.get("price", 0)))
        listed_price = float(prod.get("price", 0))
        if offered_price >= listed_price:
            return {
                "accepted": True,
                "final_price": listed_price,
                "message": f"Great! The price is ₹{int(listed_price)} per {prod.get('unit', 'unit')}.",
            }
        if offered_price >= min_price:
            return {
                "accepted": True,
                "final_price": offered_price,
                "message": f"Deal! We can do ₹{int(offered_price)} for you. 🎉",
            }
        # Below minimum – counter at min price
        return {
            "accepted": False,
            "final_price": None,
            "counter_price": min_price,
            "message": (f"Our best price for **{prod['name']}** is ₹{int(min_price)} per unit. "
                        f"We cannot go below that. Would you like to proceed?"),
        }

    def check_availability(self, product_id: str, quantity: int, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"available": False, "reason": "Product not found"}
        if not prod.get("available", True):
            return {"available": False, "reason": "Product is currently unavailable"}
        stock = prod.get("stock", 0)
        if stock < quantity:
            return {
                "available": False,
                "reason": f"Only {stock} {prod.get('unit', 'units')} available, but you requested {quantity}.",
                "current_stock": stock,
            }
        return {"available": True, "current_stock": stock, "product": prod}


# ===========================================================================
# PromotionAgent
# ===========================================================================

POSTER_TEMPLATES = {
    "festive": {
        "background": "#FF6B35",
        "accent": "#FFD700",
        "text_color": "#FFFFFF",
        "layout": "festive_banner",
        "emoji": "🎉🌟🎊",
    },
    "minimal": {
        "background": "#F5F5F0",
        "accent": "#2D5016",
        "text_color": "#1A1A1A",
        "layout": "clean_minimal",
        "emoji": "✨",
    },
    "vibrant": {
        "background": "#E91E8C",
        "accent": "#00BCD4",
        "text_color": "#FFFFFF",
        "layout": "vibrant_grid",
        "emoji": "💫🔥⭐",
    },
    "traditional": {
        "background": "#8B0000",
        "accent": "#FFD700",
        "text_color": "#FFD700",
        "layout": "traditional_frame",
        "emoji": "🪔🌸🕉️",
    },
}

LANGUAGE_TEXTS = {
    "Tamil": {
        "order_now": "இப்போது ஆர்டர் செய்யுங்கள்!",
        "home_delivery": "வீட்டு விநியோகம்",
        "fresh": "புதிய",
        "limited_offer": "வரையறுக்கப்பட்ட சலுகை",
    },
    "Hindi": {
        "order_now": "अभी ऑर्डर करें!",
        "home_delivery": "घर पर डिलीवरी",
        "fresh": "ताजा",
        "limited_offer": "सीमित ऑफर",
    },
    "Telugu": {
        "order_now": "ఇప్పుడే ఆర్డర్ చేయండి!",
        "home_delivery": "హోమ్ డెలివరీ",
        "fresh": "తాజా",
        "limited_offer": "పరిమిత ఆఫర్",
    },
    "English": {
        "order_now": "Order Now!",
        "home_delivery": "Home Delivery Available",
        "fresh": "Fresh",
        "limited_offer": "Limited Time Offer",
    },
}


class PromotionAgent:
    def generate_poster_data(self, product_id: str, template: str,
                              language: str, db: DatabaseManager) -> Dict:
        prod = db.get_product(product_id)
        if not prod:
            return {"error": "Product not found"}

        tmpl = POSTER_TEMPLATES.get(template, POSTER_TEMPLATES["festive"])
        lang_texts = LANGUAGE_TEXTS.get(language, LANGUAGE_TEXTS["English"])

        entrepreneur = db.get_current_entrepreneur()
        business_name = entrepreneur["business_name"] if entrepreneur else "Homemade Delights"

        product_agent = ProductAgent()
        promo_content = product_agent.generate_promotional_content(prod)

        poster = {
            "product_id": product_id,
            "template": template,
            "language": language,
            "design": tmpl,
            "content": {
                "headline": promo_content["headline"],
                "subheadline": promo_content["subheadline"],
                "description": prod.get("description", ""),
                "price": f"₹{int(prod.get('price', 0))}",
                "product_name": prod.get("name"),
                "business_name": business_name,
                "cta": lang_texts["order_now"],
                "delivery_text": lang_texts["home_delivery"],
                "hashtags": promo_content["hashtags"],
                "emoji": tmpl["emoji"],
                "offer_text": lang_texts["limited_offer"],
            },
            "image_url": prod.get("image", ""),
            "created_at": datetime.utcnow().isoformat() + "Z",
        }

        # Save promotion record
        promo_record = {
            "business_id": entrepreneur["business_id"] if entrepreneur else "",
            "product_id": product_id,
            "product_name": prod.get("name"),
            "headline": promo_content["headline"],
            "description": prod.get("description", ""),
            "template": template,
            "language": language,
            "poster_data": poster,
        }
        db.create_promotion(promo_record)

        return poster


# ===========================================================================
# InsightsAgent
# ===========================================================================

class InsightsAgent:
    def generate_insights(self, db: DatabaseManager) -> Dict:
        entrepreneur = db.get_current_entrepreneur()
        if not entrepreneur:
            return {}

        business_id = entrepreneur["business_id"]
        orders = db.list_orders(business_id)
        products = db.list_products(business_id)
        customers = db.list_customers(business_id)

        total_revenue = sum(o.get("amount", 0) for o in orders if o.get("status") != "cancelled")
        delivered = [o for o in orders if o.get("status") == "delivered"]
        pending = [o for o in orders if o.get("status") in ("new", "confirmed", "preparing", "packed")]

        # Best sellers
        product_sales: Dict[str, Dict] = {}
        for o in orders:
            if o.get("status") == "cancelled":
                continue
            pid = o.get("product_id", "")
            pname = o.get("product_name", "Unknown")
            if pid not in product_sales:
                product_sales[pid] = {"product_id": pid, "product_name": pname, "qty": 0, "revenue": 0}
            product_sales[pid]["qty"] += o.get("quantity", 0)
            product_sales[pid]["revenue"] += o.get("amount", 0)

        best_sellers = sorted(product_sales.values(), key=lambda x: x["revenue"], reverse=True)[:3]

        # Revenue by day
        rev_by_day: Dict[str, float] = {}
        for o in orders:
            if o.get("status") == "cancelled":
                continue
            day = o.get("date", "unknown")
            rev_by_day[day] = rev_by_day.get(day, 0) + o.get("amount", 0)

        # Stock alerts
        low_stock = [p for p in products if p.get("stock", 0) <= 5]

        return {
            "summary": {
                "total_revenue": total_revenue,
                "total_orders": len(orders),
                "delivered_orders": len(delivered),
                "pending_orders": len(pending),
                "total_customers": len(customers),
                "total_products": len(products),
                "average_order_value": round(total_revenue / len(orders), 2) if orders else 0,
            },
            "best_sellers": best_sellers,
            "revenue_by_day": rev_by_day,
            "low_stock_alerts": [
                {"product_id": p["id"], "name": p["name"], "stock": p.get("stock", 0)}
                for p in low_stock
            ],
            "order_counts": {
                s: sum(1 for o in orders if o.get("status") == s)
                for s in VALID_STATUSES
            },
            "top_customers": self._top_customers(orders, customers),
        }

    def _top_customers(self, orders: List[Dict], customers: List[Dict]) -> List[Dict]:
        spend: Dict[str, float] = {}
        names: Dict[str, str] = {}
        for o in orders:
            if o.get("status") == "cancelled":
                continue
            phone = o.get("customer_phone", "unknown")
            spend[phone] = spend.get(phone, 0) + o.get("amount", 0)
            names[phone] = o.get("customer_name", phone)
        return sorted(
            [{"name": names[k], "phone": k, "total_spent": v} for k, v in spend.items()],
            key=lambda x: x["total_spent"],
            reverse=True,
        )[:5]
