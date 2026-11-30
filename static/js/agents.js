/**
 * VAANI Agentic AI System (client-side + backend integration, no external API keys required)
 * Handles intent parsing, structured action planning, seller approval, and buyer negotiation.
 */

class IntentParser {
  parse(text, language = 'en') {
    const lower = (text || '').toLowerCase().trim();
    const entities = this.extractEntities(text);
    const intent = this._detectIntent(lower, entities);
    return {
      intent,
      entities,
      confidence: intent === 'UNKNOWN' ? 0.4 : 0.92,
      language,
    };
  }

  _detectIntent(lower, entities) {
    if (!lower) return 'UNKNOWN';
    if (/(hello|hi|hey|vanakkam|namaste|namaskar|good morning|good evening)/.test(lower)) {
      if (!entities.productName && !entities.price && !entities.quantity) return 'GREET';
    }
    if (/(promo|poster|advertise|whatsapp|share|offer|discount|marketing)/.test(lower)) {
      return 'GENERATE_PROMOTION';
    }
    if (/(insight|report|revenue|earnings|profit|sales|best seller|summary)/.test(lower)) {
      return 'GET_INSIGHTS';
    }
    if (/(delivered|preparing|confirmed|ready|cancelled|order status|mark order)/.test(lower)) {
      return 'UPDATE_ORDER_STATUS';
    }
    if (/(new order|create order|place order|wants to buy|ordered)/.test(lower)) {
      return 'CREATE_ORDER';
    }
    if (/(check stock|low stock|how much stock|how many.*left|available)/.test(lower) && !entities.price) {
      return 'CHECK_STOCK';
    }
    if (/(update stock|add stock|restock|inventory|stock)/.test(lower) && !entities.price) {
      return 'UPDATE_INVENTORY';
    }
    if (/(add|create|new|have|ready|boxes|packets|pieces|sell|murukku|mixture|adhirasam|cake|saree|bangles)/.test(lower) || (entities.price && entities.quantity)) {
      return 'ADD_PRODUCT';
    }
    return 'UNKNOWN';
  }

  extractEntities(text) {
    const raw = text || '';
    const lower = raw.toLowerCase();

    // Extract prices: ₹150, Rs. 150, 150 rupees
    let price = null;
    let minPrice = null;

    const minMatch = raw.match(/(?:below|minimum|min|at least|under|less than|kam se kam)\s*(?:rs\.?|₹|inr)?\s*(\d+(?:\.\d{1,2})?)/i);
    if (minMatch) {
      minPrice = parseFloat(minMatch[1]);
    }

    const priceMatches = [...raw.matchAll(/(?:₹|rs\.?|inr)\s*(\d+(?:\.\d{1,2})?)|(\d+(?:\.\d{1,2})?)\s*(?:rupees|rs\.?|each)/gi)];
    for (const m of priceMatches) {
      const val = parseFloat(m[1] || m[2]);
      if (!isNaN(val)) {
        if (minPrice !== null && val === minPrice) continue;
        if (price === null) {
          price = val;
        }
      }
    }

    // Extract quantity + unit
    let quantity = null;
    let unit = 'unit';
    const qtyMatch = raw.match(/(\d+)\s*(boxes?|packets?|pieces?|pcs?|units?|kg|kgs|grams?|jars?|bottles?|sarees?)?/i);
    if (qtyMatch) {
      const candidate = parseInt(qtyMatch[1], 10);
      if (candidate !== price && candidate !== minPrice) {
        quantity = candidate;
        if (qtyMatch[2]) unit = qtyMatch[2].toLowerCase();
      }
    }

    // Extract product name
    let productName = null;
    const knownProducts = [
      'murukku', 'mixture', 'adhirasam', 'laddu', 'ladoo', 'pickle', 'papad',
      'chocolate cake', 'cupcake', 'brownie', 'cake', 'blouse', 'kurti', 'saree',
      'bangles', 'earrings', 'necklace', 'basket', 'honey', 'masala', 'athirasam',
    ];
    for (const kp of knownProducts) {
      if (lower.includes(kp)) {
        productName = kp.charAt(0).toUpperCase() + kp.slice(1);
        break;
      }
    }
    if (!productName) {
      const ofMatch = raw.match(/(?:boxes|packets|pieces|units|kg)\s+of\s+([a-zA-Z\s]{2,25}?)(?:\s+ready|\s+at|\s+for|$)/i);
      if (ofMatch) {
        productName = ofMatch[1].trim();
        productName = productName.charAt(0).toUpperCase() + productName.slice(1);
      }
    }

    // Order status
    let orderStatus = null;
    const statusMatch = lower.match(/\b(new|confirmed|preparing|ready|delivered|cancelled)\b/);
    if (statusMatch) orderStatus = statusMatch[1];

    return { productName, quantity, unit, price, minPrice, orderStatus };
  }
}

class VAANIAgent {
  constructor() {
    this.parser = new IntentParser();
    this.state = 'idle';
  }

  async processInstruction(text, language = 'en') {
    const langCode = window.i18n ? window.i18n.currentLang : language;
    const langMap = {
      en: 'English', ta: 'Tamil', hi: 'Hindi',
      kn: 'Kannada', ml: 'Malayalam', te: 'Telugu',
    };

    // Try backend NLU first for persistent state alignment
    try {
      const res = await fetch('/api/voice/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: langMap[langCode] || 'English' }),
      });
      if (res.ok) {
        const data = await res.json();
        return this._formatBackendPlan(data, text);
      }
    } catch (_) {
      // Fallback gracefully to local deterministic NLU
    }

    return this._buildLocalPlan(text, langCode);
  }

  _formatBackendPlan(data, rawText) {
    const backendPlan = data.action_plan || {};
    const entities = data.entities || {};
    const steps = backendPlan.steps || [];

    const actionTypeMap = {
      create_product: 'add_product',
      update_stock: 'update_stock',
      create_order: 'create_order',
      update_order_status: 'create_order',
      generate_promotion: 'send_promotion',
      check_stock: 'update_stock',
      get_insights: 'info',
    };

    const actions = steps.map(s => ({
      type: actionTypeMap[s.action] || 'info',
      label: s.label || s.action,
      value: s.detail || s.description || '',
    }));

    if (entities.min_price) {
      actions.push({
        type: 'update_price',
        label: 'Enforce Minimum Price',
        value: `₹${entities.min_price} (AI buyer assistant will never sell below this)`,
      });
    }

    if (actions.length === 0) {
      actions.push({ type: 'info', label: 'VAANI Assistant', value: data.response || rawText });
    }

    return {
      intent: data.intent || 'UNKNOWN',
      summary: backendPlan.title || `Understood: "${rawText}"`,
      actions,
      response: data.response || 'Here is what I understood. Please confirm to execute.',
      backend_plan: backendPlan,
      entities,
    };
  }

  _buildLocalPlan(text, language) {
    const parsed = this.parser.parse(text, language);
    const { intent, entities } = parsed;
    const actions = [];
    let summary = `Here's what I understood from "${text}"`;
    let response = '';

    if (intent === 'ADD_PRODUCT') {
      const name = entities.productName || 'New Product';
      const price = entities.price || 150;
      const minPrice = entities.minPrice || Math.round(price * 0.85);
      const qty = entities.quantity || 10;
      const unit = entities.unit || 'box';

      summary = `Add ${name} (${qty} ${unit}s) at ₹${price} each`;
      actions.push({ type: 'add_product', label: 'Create product listing', value: `${name} – ₹${price}/${unit}` });
      actions.push({ type: 'update_stock', label: 'Add inventory', value: `${qty} ${unit}s available` });
      actions.push({ type: 'update_price', label: 'Set minimum price', value: `₹${minPrice} (never sell below this)` });
      actions.push({ type: 'send_promotion', label: 'Prepare promotional poster', value: `Ready for WhatsApp sharing` });
      response = `Got it! I will list ${qty} ${unit}s of ${name} at ₹${price} each, with a minimum price of ₹${minPrice}. Shall I go ahead?`;

      return {
        intent,
        summary,
        actions,
        response,
        entities,
        backend_plan: {
          intent: 'ADD_PRODUCT',
          entities: {
            product_name: name,
            price,
            min_price: minPrice,
            quantity: qty,
            unit,
          },
          steps: [
            { action: 'create_product', data: { name, price, min_price: minPrice, stock: qty, unit } },
          ],
        },
      };
    }

    if (intent === 'GREET') {
      summary = 'Friendly greeting';
      actions.push({ type: 'info', label: 'VAANI is ready', value: 'Tell me what you want to do with your business today!' });
      response = 'Namaste! I am VAANI, your AI business partner. How can I help you grow your business today?';
    } else {
      actions.push({ type: 'info', label: 'Process instruction', value: text });
      response = 'I understood your instruction. Tap Confirm to proceed.';
    }

    return { intent, summary, actions, response, entities };
  }

  async executeActionPlan(plan, approved = true) {
    if (!approved || !plan) return { cancelled: true };
    const res = await fetch('/api/voice/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan }),
    });
    return await res.json();
  }
}

class BuyerAgent {
  handleMessage(message, product, stock) {
    const lower = (message || '').toLowerCase();
    const minPrice = product?.min_price ?? product?.minPrice ?? 130;
    const currentPrice = product?.price ?? 150;
    const availStock = stock ?? product?.stock ?? 0;

    // Price negotiation detection
    const priceMatch = message.match(/(?:₹|rs\.?|inr)?\s*(\d+)/i);
    if (/(discount|less|lower|give.*for|can you do|offer|cheap|reduce|₹|rs)/i.test(lower) && priceMatch) {
      const offered = parseInt(priceMatch[1], 10);
      if (offered < minPrice) {
        return {
          response: `The seller's minimum price is ₹${minPrice}. I can offer ${product?.name || 'this item'} for ₹${minPrice}. Would you like to order?`,
          suggestedPrice: minPrice,
          canProceed: true,
        };
      }
      return {
        response: `Yes! I can offer ${product?.name || 'this item'} at ₹${offered}. We have ${availStock} available!`,
        suggestedPrice: offered,
        canProceed: true,
      };
    }

    if (/(stock|available|how many|left|quantity)/i.test(lower)) {
      return {
        response: availStock > 0
          ? `We currently have ${availStock} units of ${product?.name || 'this product'} in stock!`
          : `Sorry, ${product?.name || 'this product'} is currently out of stock.`,
        suggestedPrice: currentPrice,
        canProceed: availStock > 0,
      };
    }

    return {
      response: `${product?.name || 'Our product'} is freshly homemade at ₹${currentPrice}. ${availStock} units are available right now!`,
      suggestedPrice: currentPrice,
      canProceed: true,
    };
  }
}

const DEMO_CONVERSATIONS = {
  murukku_instruction: {
    input: "I have 30 boxes of murukku ready at ₹150 each. Don't sell below ₹130.",
    response: {
      intent: 'ADD_PRODUCT',
      entities: { productName: 'Murukku', quantity: 30, price: 150, minPrice: 130 },
      action_plan: {
        title: "Here's what I understood",
        steps: [
          { action: 'Create product listing', detail: 'Murukku – ₹150/box' },
          { action: 'Add inventory', detail: '30 boxes available' },
          { action: 'Set minimum price', detail: '₹130 (I will never sell below this)' },
          { action: 'Generate promotional content', detail: 'WhatsApp-ready poster' },
        ],
      },
    },
  },
};

window.IntentParser = IntentParser;
window.VAANIAgent = VAANIAgent;
window.BuyerAgent = BuyerAgent;
window.DEMO_CONVERSATIONS = DEMO_CONVERSATIONS;
