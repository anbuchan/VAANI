# VAANI – Final 3-Minute Hackathon Demo Script

## Setup Before Demo
1. Open terminal in `C:\Users\anbuc\.gemini\antigravity\scratch\vaani`.
2. Start server: `python -m uvicorn app.main:app --host 0.0.0.0 --port 8000`
3. Open `http://localhost:8000` in Chrome/Edge (use mobile device view ~390px or desktop).

---

## Step-by-Step Pitch Walkthrough

### 1. Welcome & Character Universe (0:00 – 0:30)
- Show the **Welcome Screen** with the animated **VAANI** character and the 5 women entrepreneur characters (*Meera, Anu, Kavya, Priya, Lakshmi*).
- Tap **தமிழ் (Tamil)** language pill to show instant multilingual UI switching.
- Click **"Start My Business Journey"**.

### 2. Inclusive Onboarding (0:30 – 0:55)
- Step through onboarding as **Meera** (*Meera Homemade Snacks*, *Home-Based Business*, *Homemade Food & Snacks*, *Tamil*, *Voice-first*).
- Show the personalized welcome with Meera's character and click **Go to My Dashboard**.

### 3. Dashboard & Guided First-Sale Journey (0:55 – 1:15)
- Highlight the **Guided First-Sale Journey** card, live business metrics, and the prominent **Microphone** button.

### 4. Voice-First Agentic Workflow (1:15 – 1:55)
- Open the **Voice Assistant** and tap the example chip (or speak):  
  *"I have 30 boxes of murukku ready at ₹150 each. Don't sell below ₹130."*
- Point out that VAANI **never acts silently** — it shows a structured **Action Plan** (`Murukku`, `30 boxes`, `₹150`, `Min ₹130`) and asks for **Confirm**.
- Click **Confirm** → Product and inventory update immediately.

### 5. Promotional Studio & WhatsApp Sharing (1:55 – 2:20)
- Open **Promotional Studio**, select **Murukku**, click **Generate Poster**, and show the downloadable PNG + **Share on WhatsApp** button.

### 6. Customer Storefront & AI Price Protection (2:20 – 3:00)
- Open `http://localhost:8000/storefront/biz-meera-001` in a new tab.
- Open the **VAANI Chat Widget** and ask: *"Can you give this for ₹110?"*
- Show VAANI protecting Meera's livelihood: *"Our best price for Murukku is ₹130 per unit. We cannot go below that."*
- Place an order for **2 boxes** → Return to Meera's Dashboard/Inventory to show stock automatically reduced from `30` to `28`.
