# VAANI – Women-Entrepreneur UX Audit

## Target Users & Inclusivity Principles
VAANI is built for Indian women running:
- Home-based food & snacks kitchens (e.g., Meera)
- Home bakeries (e.g., Anu)
- Boutiques & tailoring studios (e.g., Kavya)
- Handmade crafts & jewellery businesses (e.g., Priya)
- Rural & Self-Help Group (SHG) producers (e.g., Lakshmi)

## UX Improvements Applied During Audit
1. **Business Model Recognition in Onboarding**: Added explicit selection for *Home-Based Business*, *Individual / Independent Maker*, *Women's Self-Help Group (SHG)*, and *Rural / Village Producer* in Onboarding Step 2 (`#onboardBizModel`).
2. **Guided First-Sale Journey on Dashboard**: Added `#firstSaleJourney` with 4 beginner-friendly steps (*1. Speak to add your product → 2. Make a WhatsApp poster → 3. Share your store link → 4. Confirm your first order*) so first-time digital sellers never feel lost.
3. **Zero-Jargon Language**: Replaced technical terms with plain, supportive language (e.g., *"Minimum price (I will never sell below this)"*, *"Speak naturally"*).
4. **Low-Connectivity & Basic-Phone Resilience**:
   - All 6 characters are inline animated SVGs (zero external image downloads required).
   - Voice assistant automatically falls back to text input and example chips when browser speech recognition is unavailable.
   - Works offline against local FastAPI without external API keys.
5. **Seller-Controlled Pricing Protection**: Both the product form (`min_price <= price`) and the storefront `BuyerAgent` strictly enforce the seller's minimum price.
