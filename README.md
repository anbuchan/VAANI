# VAANI – Your AI Business Partner for Indian Women Entrepreneurs

<div align="center">

```
  ╦  ╦  ╔═╗  ╔═╗  ╔╗╔  ╦
  ╚╗╔╝  ╠═╣  ╠═╣  ║║║  ║
   ╚╝   ╩ ╩  ╩ ╩  ╝╚╝  ╩
```

**Her Voice. Her Business. Her Future.**

*A multilingual, agentic AI voice-based business assistant built exclusively for women entrepreneurs in India.*

</div>

---

## 🌟 What is VAANI?

VAANI (वाणी) is an AI-powered business companion that lets Indian women entrepreneurs manage their entire business using just their voice — in their preferred language.

**A woman can speak naturally:**
> "I have 30 boxes of murukku ready at ₹150 each. Don't sell below ₹130."

**VAANI understands, creates a business plan, and asks for confirmation before acting.**

### Who is VAANI for?
- 🍱 Women running homemade food & snacks businesses
- 🎂 Home bakers and dessert makers
- 👗 Boutique owners, tailors and clothing designers
- 💍 Handicraft and jewellery makers
- 🌾 Rural and semi-urban women entrepreneurs

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🎤 **Voice Assistant** | Natural language voice commands in Tamil, Hindi, Kannada, Malayalam, Telugu, English |
| 🤖 **Agentic AI** | Intent recognition → Action planning → Seller approval → Execution |
| 📦 **Product Management** | Add, edit, inventory tracking with stock protection |
| 🎨 **Promotional Studio** | Generate beautiful promotional posters, share on WhatsApp |
| 📋 **Order Management** | Full order lifecycle with status tracking |
| 🏪 **Customer Storefront** | Shareable store link for customers |
| 🤝 **AI Buyer Assistant** | Negotiates prices within seller-defined minimum |
| 📊 **Business Insights** | Sales analytics in simple language |
| 🔍 **Discovery** | Customers can find local women-led businesses |
| 🌐 **Multilingual** | 6 Indian languages fully supported |

---

## 🚀 Quick Start

### Option 1: Run with Python (Recommended for Development)

**Prerequisites:** Python 3.10+ installed

```bash
# 1. Clone or navigate to the project
cd vaani

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the application
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# 4. Open in browser
# http://localhost:8000
```

### Option 2: Run with Docker

**Prerequisites:** Docker and Docker Compose installed

```bash
# 1. Build and start
docker-compose up --build

# 2. Open in browser
# http://localhost:8000

# 3. Stop
docker-compose down
```

> ✅ **No API keys required!** VAANI works completely offline using the browser's built-in Web Speech API and local AI logic.

---

## 🎭 Demo – The Complete Meera Journey

The app comes pre-loaded with Meera's demo business: **Meera Homemade Snacks**

### Walkthrough:
1. Open http://localhost:8000
2. Click **"Start My Business Journey"**
3. Complete the onboarding (or skip — Meera's data is pre-loaded)
4. On the Dashboard, tap the **microphone button**
5. Say (or type): *"I have 30 boxes of murukku ready at ₹150 each. Don't sell below ₹130."*
6. VAANI shows the action plan — click **Confirm**
7. Products & inventory are updated
8. Go to **Promotional Studio** → Generate & download a poster
9. Share the storefront link with a "customer"
10. Customer visits the store and tries to negotiate price below ₹130
11. VAANI holds the minimum price line
12. Customer places an order
13. Meera receives a notification and updates the order status

---

## 🏗️ Application Architecture

```
vaani/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI application, all routes
│   ├── database.py      # JSON-based data persistence
│   └── agents.py        # Agentic AI modules
├── static/
│   ├── css/
│   │   └── vaani.css    # Complete design system
│   ├── js/
│   │   ├── characters.js  # SVG character illustrations
│   │   ├── i18n.js        # 6-language translations
│   │   ├── agents.js      # Client-side AI agent logic
│   │   └── app.js         # Main application controller
│   ├── index.html         # Main SPA (all screens)
│   └── storefront.html    # Public customer storefront
├── data/
│   └── vaani.json         # JSON database (auto-created with demo data)
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── requirements.txt
└── README.md
```

### Agentic AI Workflow:
```
User speaks/types
    ↓
IntentParser (keyword matching, multilingual)
    ↓
Action Plan (structured steps with details)
    ↓
Seller Approval (always asks before acting)
    ↓
Tool Execution (createProduct, updateInventory, etc.)
    ↓
Data Update + Voice/Text Response
```

---

## 🌐 Supported Languages

| Language | Code | Status |
|----------|------|--------|
| English | en | ✅ Full |
| Tamil (தமிழ்) | ta | ✅ Full |
| Hindi (हिंदी) | hi | ✅ Full |
| Kannada (ಕನ್ನಡ) | kn | ✅ Full |
| Malayalam (മലയാളം) | ml | ✅ Full |
| Telugu (తెలుగు) | te | ✅ Full |

---

## 🌈 Characters

| Character | Business | Description |
|-----------|----------|-------------|
| VAANI | AI Companion | The main AI business partner |
| Meera | Homemade Food | Traditional snacks, pickles, homemade products |
| Anu | Home Bakery | Cakes, desserts, baked goods |
| Kavya | Boutique | Tailoring, clothing, fashion |
| Priya | Handicrafts | Jewellery, art, handmade products |
| Lakshmi | Rural Business | Local produce, SHG products |

---

## 🔧 Configuration

The application works with zero configuration. If you want to extend it:

```bash
cp .env.example .env
# Edit .env as needed
```

Environment variables (all optional):

| Variable | Default | Description |
|----------|---------|-------------|
| `VAANI_ENV` | `development` | Environment mode |
| `VAANI_PORT` | `8000` | Server port |
| `GOOGLE_SPEECH_API_KEY` | None | For enhanced speech (browser API used by default) |

---

## 📱 Mobile Support

VAANI is mobile-first. Open http://localhost:8000 on your phone (same network) to experience the full mobile UI with:
- Large touch targets
- Bottom navigation bar
- Voice activation
- WhatsApp sharing

---

## 🤝 Built For

VAANI was built for the **Women Entrepreneurs Hackathon** as an AI-powered solution to empower Indian women in business. The goal: make sophisticated business management as simple as a conversation.

**VAANI – Her Voice. Her Business. Her Future.** 🌸

---

## 📄 License

MIT License — Free to use, modify, and distribute.
