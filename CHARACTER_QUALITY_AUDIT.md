# VAANI – Character Quality Audit

## Visual Direction
Upgraded all 6 characters in `static/js/characters.js` to **minimal editorial flat-vector art** inspired by contemporary minimal vector illustrations:
- Clean, organic vector silhouettes with warm skin tones and contemporary Indian attire.
- Active, dignified poses (speaking/guiding, presenting snacks, baking, tailoring, crafting, and carrying local produce) rather than stiff geometric shapes.
- Contextual speech bubbles (`char-speech-bubble`) and non-intrusive CSS animations:
  - `vaaniCharBreathe` (3.8s subtle breathing)
  - `vaaniCharBlink` (4.2s natural eye blink)
  - `vaaniCharWave` (3.2s friendly wave/drape motion)
  - `vaaniCharFloat` (3.4s gentle prop float)
  - `@media (prefers-reduced-motion: reduce)` respected.

## Character Roster & Consistency Fixes
During Phase 1, we found that `static/index.html` referenced mismatched character keys (`ananya`, `kavitha`, and swapped `priya`/`meena`/`lakshmi`). All references across `index.html`, `characters.js`, and `app.js` are now unified:

| Key | Name | Role / Business Context | Attire & Action Prop |
|---|---|---|---|
| `vaani` | **VAANI** | Primary AI Business Partner | Plum kurti, rose dupatta, glowing voice orb |
| `meera` | **Meera** | Homemade Food & Snacks | Rose kurti, cream apron, brass murukku platter |
| `anu` | **Anu** | Home Bakery | Mustard kurti, coral apron, decorated cake stand |
| `kavya` | **Kavya** | Boutique & Tailoring | Purple tunic, measuring tape, flowing silk fabric |
| `priya` | **Priya** | Handmade Crafts & Jewellery | Teal mirror-work kurta, terracotta & gold necklace |
| `lakshmi` | **Lakshmi** | Rural & SHG Entrepreneur | Handloom saree, woven basket with honey & produce |
