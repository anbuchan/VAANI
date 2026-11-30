# VAANI – Pre-Upgrade Diagnostic Report (Phase 1)

1. **Plain-Text Language Selection:** Onboarding Step 4 (`static/index.html:413-450`) uses `.lang-selector-grid` / `.lang-option-card`, which had no card grid styling in the editorial CSS override and no click/keyboard handler in `static/js/app.js`.
2. **Multilingual Voice Recognition & Intent Routing:** `IntentParser` (`static/js/agents.js`) and `IntentRouter` (`app/agents.py`) lacked native-script keywords for Tamil, Hindi, Kannada, Malayalam, and Telugu, and `VoiceAssistant` lacked direct screen-navigation routing for Promotions, Storefront, Insights, Inventory, and Language Switching.
3. **Language Switching Sync:** `#onboarding .lang-option-card`, `#promotions` language pills, and `#settings` language controls were not unified with `window.i18n.setLanguage()`.
4. **Product Photo Capture & Reuse:** `#imageUploadArea` and `#productImageUpload` in `static/index.html:953-960` had no JS event handlers in `app.js`; `ProductManager.saveForm()` did not persist `image`, and `PromotionStudio.drawCanvas()` did not render product photos.
5. **Hidden Poster Preview:** `#posterPreview` (`static/index.html:1316`) has `.hidden`, and `PromotionStudio.drawCanvas()` never removed `.hidden` after generating a poster.
6. **Missing Product Video, Food Hygiene Checklist & PWA:** No video upload/storage endpoint or storefront video player, no persisted food hygiene checklist with FSSAI guidance, and no `manifest.json` / `sw.js`.
