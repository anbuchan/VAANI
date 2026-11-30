// ============================================================================
// VAANI Character System – Wispr-Style Editorial Lineup & Sprite Portraits
// Uses /static/img/vaani-characters.png (6 characters left-to-right on #141416):
//   0%   -> vaani   (AI Guide with headphones)
//   20%  -> meera   (Tamil Homemade Food & Murukku)
//   40%  -> anu     (Home Baker with whisk & cake)
//   60%  -> kavya   (Boutique & Tailoring with tape & fabric)
//   80%  -> priya   (Handicrafts & Terracotta pot)
//   100% -> lakshmi (Rural & SHG Entrepreneur with ledger)
// ============================================================================

const VAANI_CHARACTERS = {
  vaani: {
    name: 'VAANI',
    role: 'AI Business Partner',
    business: 'AI Business Partner',
    spritePos: '0% 18%',
    color: '#8B5CF6',
    bubble: 'Namaste! Tell me what you want to sell today.',
  },
  meera: {
    name: 'Meera',
    role: 'Homemade Food & Snacks',
    business: 'Homemade Food & Snacks',
    spritePos: '20% 18%',
    color: '#C4B5FD',
    bubble: 'Fresh homemade murukku & snacks ready!',
  },
  anu: {
    name: 'Anu',
    role: 'Home Baker',
    business: 'Home Bakery',
    spritePos: '40% 18%',
    color: '#F59E0B',
    bubble: 'Custom cakes baked fresh from my home oven!',
  },
  kavya: {
    name: 'Kavya',
    role: 'Boutique & Tailoring',
    business: 'Boutique & Tailoring',
    spritePos: '60% 18%',
    color: '#8B5CF6',
    bubble: 'Custom blouses & boutique tailoring with care!',
  },
  priya: {
    name: 'Priya',
    role: 'Handmade Crafts & Jewellery',
    business: 'Handmade Crafts & Jewellery',
    spritePos: '80% 18%',
    color: '#F59E0B',
    bubble: 'Handcrafted terracotta & art made with love!',
  },
  lakshmi: {
    name: 'Lakshmi',
    role: 'Rural & SHG Entrepreneur',
    business: 'Rural & SHG Business',
    spritePos: '100% 18%',
    color: '#8B5CF6',
    bubble: 'Natural local produce & SHG goods!',
  },
};

class CharacterManager {
  constructor() {
    this.injectAnimationStyles();
  }

  injectAnimationStyles() {
    if (document.getElementById('vaani-char-animations')) return;
    const style = document.createElement('style');
    style.id = 'vaani-char-animations';
    style.textContent = `
      .vaani-char-portrait {
        background-image: url('/static/img/vaani-characters.png');
        background-size: 600% auto;
        background-repeat: no-repeat;
        background-color: #141416;
        border-radius: 50%;
        border: 2px solid rgba(196, 181, 253, 0.55);
        box-shadow: 0 6px 20px rgba(139, 92, 246, 0.18);
        flex-shrink: 0;
        display: inline-block;
        animation: vaaniPortraitFloat 4s ease-in-out infinite;
      }
      .vaani-char-portrait--sm { width: 44px; height: 44px; }
      .vaani-char-portrait--md { width: 72px; height: 72px; border-radius: 18px; }
      .vaani-char-portrait--lg { width: 88px; height: 88px; border-radius: 22px; }
      .vaani-lineup-banner {
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        display: block;
        border-radius: 16px 16px 0 0;
        object-fit: cover;
      }
      .char-speech-bubble {
        background: #FFFFFF;
        color: #141416;
        border: 1px solid #E7E5E4;
        border-radius: 12px;
        padding: 8px 12px;
        font-size: 0.78rem;
        font-weight: 500;
        box-shadow: 0 4px 14px rgba(20, 20, 22, 0.06);
        margin-top: 8px;
        text-align: center;
        max-width: 240px;
      }
      @keyframes vaaniPortraitFloat {
        0%, 100% { transform: translateY(0px); box-shadow: 0 6px 20px rgba(139, 92, 246, 0.18); }
        50% { transform: translateY(-3px); box-shadow: 0 10px 26px rgba(139, 92, 246, 0.30); }
      }
      @media (prefers-reduced-motion: reduce) {
        .vaani-char-portrait { animation: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  render(characterKey, containerOrId, options = {}) {
    const key = VAANI_CHARACTERS[characterKey] ? characterKey : 'vaani';
    const charData = VAANI_CHARACTERS[key];
    const el = typeof containerOrId === 'string'
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!el) return;

    // Welcome hero displays the full 6-character lineup banner
    if (el.id === 'welcomeCharDisplay') {
      el.innerHTML = `<img src="/static/img/vaani-characters.png" alt="VAANI 6-character lineup: VAANI, Meera, Anu, Kavya, Priya, and Lakshmi" class="vaani-lineup-banner" />`;
      return;
    }

    const cls = el.className || '';
    let sizeClass = 'vaani-char-portrait--md';
    if (cls.includes('--xs') || cls.includes('--sm') || cls.includes('--avatar') || cls.includes('--bubble')) {
      sizeClass = 'vaani-char-portrait--sm';
    } else if (cls.includes('--lg') || cls.includes('--dashboard') || cls.includes('--voice') || cls.includes('--parade')) {
      sizeClass = 'vaani-char-portrait--lg';
    }

    el.innerHTML = `
      <div class="vaani-char-portrait ${sizeClass}"
           style="background-position: ${charData.spritePos};"
           role="img"
           aria-label="${charData.name} – ${charData.role}"></div>
      ${options.showBubble ? `<div class="char-speech-bubble">${options.bubbleText || charData.bubble}</div>` : ''}
    `;
  }

  renderAllPlaceholders() {
    document.querySelectorAll('.char-display[data-character]').forEach(el => {
      const key = el.getAttribute('data-character') || 'vaani';
      this.render(key, el);
    });
  }

  setMood(containerId, mood) {
    const el = document.getElementById(containerId);
    if (el) el.dataset.mood = mood;
  }
}

window.VAANI_CHARACTERS = VAANI_CHARACTERS;
window.CharacterManager = CharacterManager;
