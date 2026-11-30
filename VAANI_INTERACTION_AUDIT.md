# VAANI – Screen & Interaction Audit

| Screen / Component | Implemented Interactions & Backend Wiring | Status |
|---|---|---|
| **Welcome (`#welcome`)** | `vaani-logo.png` (40×40), 6-character lineup (`vaani-characters.png`), language pills (`en`/`ta`/`hi`/`kn`/`ml`/`te`), live Tamil demo pill, CTA buttons | **Verified (API/DOM)** |
| **Onboarding (`#onboarding`)** | 6-step wizard, Home-Based/Individual/SHG/Rural business model selector, 5 business types paired with characters, `PUT /api/entrepreneur` | **Verified** |
| **Dashboard (`#dashboard`)** | Utility bar, white hero card, `48px` `"Tap to Speak"` pill, clickable Tamil/English prompt chips, 6 animated KPI counters (`/api/dashboard/metrics`), 6 Quick Actions, 4-step Guided Journey, Activity Feed | **Verified** |
| **Voice Assistant (`#voice`)** | Web Speech API + text fallback, `idle`/`listening`/`processing`/`responding`/`error` states, `/api/voice/process` → action plan preview → `/api/voice/execute` | **Verified** |
| **Products & Form (`#products`, `#product-form`)** | Search filter, live preview (`#productPreviewName`, `#productPreviewPrice`), AI template description, `min_price <= price` validation, `POST`/`PUT`/`DELETE /api/products` | **Verified** |
| **Orders (`#orders`)** | Status filter tabs, status dropdown (`PUT /api/orders/{id}/status`) | **Verified** |
| **Inventory (`#inventory`)** | Low-stock banner, `+5` / `-1` stock adjustments (`PUT /api/inventory/{id}`) with non-negative stock guard | **Verified** |
| **Promotional Studio (`#promotions`)** | Product select, 4 templates, language select, HTML5 Canvas poster generation (`/api/promotions/poster`), PNG download, WhatsApp share | **Verified** |
| **Business Insights (`#insights`)** | Animated bar chart (`#salesBarChart`), revenue, order count, best seller (`/api/insights`) | **Verified** |
| **Nearby Discovery (`#discovery`)** | Category filter chips (`all`, `food`, `bakery`, `boutique`, `crafts`, `rural`), empty state, Storefront links (`/api/discovery`) | **Verified** |
| **Settings (`#settings`)** | Profile/character/language persistence (`PUT /api/entrepreneur`, `localStorage`) | **Verified** |
| **Storefront (`/storefront/{id}`)** | Public product catalog, Buyer AI negotiation enforcing `min_price`, stock-validated order placement | **Verified** |
