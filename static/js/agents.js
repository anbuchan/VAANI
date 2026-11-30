/**
 * VAANI Agentic AI System (Multilingual NLU + Action Planning + Buyer Price Guard)
 * Supports English, Tamil, Hindi, Kannada, Malayalam, Telugu.
 */

class IntentParser {
  parse(text, language = 'en') {
    const lower = (text || '').toLowerCase().trim();
    const entities = this.extractEntities(text);
    const intent = this._detectIntent(lower, entities);
    return {
      intent,
      entities,
      confidence: intent === 'UNKNOWN' ? 0.4 : 0.94,
      language,
    };
  }

  _detectIntent(lower, entities) {
    if (!lower) return 'UNKNOWN';

    // 1. Change language
    if (/(change language|switch to|speak in|language to|மொழி|भाषा)/i.test(lower) ||
        (/^(tamil|hindi|kannada|malayalam|telugu|english|தமிழ்|हिंदी|ಕನ್ನಡ|മലയാളം|తెలుగు)$/i.test(lower))) {
      return 'CHANGE_LANGUAGE';
    }

    // 2. Open storefront
    if (/(open storefront|open my store|view store|show store|customer store|storefront|my shop|கடை திற|स्टोर खोलें)/i.test(lower)) {
      return 'OPEN_STOREFRONT';
    }

    // 3. Promotion / Poster (Priority)
    if (/(promo|promotion|promote|poster|advertise|whatsapp|marketing|விளம்பரம்|போஸ்டர்|प्रमोशन|पोस्टर|ವಿಜ್ಞಾಪನೆ|പ്രചാരണം|ప్రచారం)/i.test(lower)) {
      return 'GENERATE_PROMOTION';
    }

    // 4. Greeting
    if (/(hello|hi|hey|vanakkam|namaste|namaskar|வணக்கம்|नमस्ते)/i.test(lower) &&
        !entities.productName && !entities.price && !entities.quantity) {
      return 'GREET';
    }

    // 5. Business Insights
    if (/(insight|report|revenue|earnings|profit|sales|best seller|summary|வருமானம்|லாபம்|कमाई|बिक्री)/i.test(lower)) {
      return 'GET_INSIGHTS';
    }

    // 6. Orders
    if (/(delivered|preparing|confirmed|cancelled|order status|mark order)/i.test(lower)) {
      return 'UPDATE_ORDER_STATUS';
    }
    if (/(new order|create order|place order|wants to buy|ordered|show.*orders|view orders|ஆர்டர்|ऑर्डर)/i.test(lower)) {
      return 'CREATE_ORDER';
    }

    // 7. Inventory / Stock check
    if (/(check stock|check inventory|inventory|low stock|how much stock|how many.*left|இருப்பு|स्टॉक)/i.test(lower) && !entities.price) {
      return 'CHECK_STOCK';
    }

    // 8. Add product (with English, Tamil, Hindi food terms)
    if (/(add|create|new|have|ready|boxes|packets|pieces|sell|சேர்|जोड़ें|murukku|mixture|adhirasam|thattai|seedai|முறுக்கு|மிக்சர்|அதிரசம்|தட்டை|சீடை)/i.test(lower) ||
        (entities.price && entities.quantity)) {
      return 'ADD_PRODUCT';
    }

    return 'UNKNOWN';
  }

  extractEntities(text) {
    const raw = text || '';
    const lower = raw.toLowerCase();

    // Target language detection
    let targetLang = null;
    const langMap = [
      ['ta', /(tamil|தமிழ்|तमिल)/i],
      ['hi', /(hindi|हिंदी|हिन्दी)/i],
      ['kn', /(kannada|ಕನ್ನಡ)/i],
      ['ml', /(malayalam|മലയാളം)/i],
      ['te', /(telugu|తెలుగు)/i],
      ['en', /(english|ஆங்கிலம்|अंग्रेजी)/i],
    ];
    for (const [code, rx] of langMap) {
      if (rx.test(lower)) { targetLang = code; break; }
    }

    // Prices
    let price = null;
    let minPrice = null;
    const minMatch = raw.match(/(?:below|minimum|min|at least|under|less than|kam se kam|குறைந்தபட்சம்)\s*(?:rs\.?|₹|inr)?\s*(\d+(?:\.\d{1,2})?)/i);
    if (minMatch) minPrice = parseFloat(minMatch[1]);

    const priceMatches = [...raw.matchAll(/(?:₹|rs\.?|inr)\s*(\d+(?:\.\d{1,2})?)|(\d+(?:\.\d{1,2})?)\s*(?:rupees|rs\.?|each|ரூபாய்|रुपये)/gi)];
    for (const m of priceMatches) {
      const val = parseFloat(m[1] || m[2]);
      if (!isNaN(val)) {
        if (minPrice !== null && val === minPrice) continue;
        if (price === null) price = val;
      }
    }

    // Quantity + unit
    let quantity = null;
    let unit = 'box';
    const qtyMatch = raw.match(/(\d+)\s*(boxes?|packets?|pieces?|pcs?|units?|kg|kgs|grams?|jars?|bottles?|பாக்கெட்|பாக்ஸ்)?/i);
    if (qtyMatch) {
      const candidate = parseInt(qtyMatch[1], 10);
      if (candidate !== price && candidate !== minPrice) {
        quantity = candidate;
        if (qtyMatch[2]) unit = qtyMatch[2].toLowerCase();
      }
    }

    // Product name (including Tamil & Hindi scripts + homemade snacks)
    let productName = null;
    const nativeMap = [
      ['Murukku', /(murukku|முறுக்கு|मुरुक्कु)/i],
      ['Adhirasam', /(adhirasam|athirasam|அதிரசம்|अधिरसम)/i],
      ['Mixture', /(mixture|மிக்சர்|मिक्सचर)/i],
      ['Thattai', /(thattai|தட்டை|थट्टई)/i],
      ['Seedai', /(seedai|சீடை|सीडई)/i],
      ['Laddu', /(laddu|ladoo|லட்டு|लड्डू)/i],
      ['Pickle', /(pickle|ஊறுகாய்|अचार)/i],
      ['Papad', /(papad|appalam|அப்பளம்|पापड़)/i],
      ['Cake', /(chocolate cake|cupcake|brownie|cake)/i],
      ['Blouse', /(blouse|kurti|saree)/i],
    ];
    for (const [eng, rx] of nativeMap) {
      if (rx.test(lower)) { productName = eng; break; }
    }
    if (!productName) {
      const forMatch = raw.match(/(?:for|promote|about)\s+(?:my\s+)?([a-zA-Z\s]{2,25}?)(?:\s+product|\s+please|$)/i);
      if (forMatch) {
        productName = forMatch[1].trim();
        productName = productName.charAt(0).toUpperCase() + productName.slice(1);
      }
    }

    return { productName, quantity, unit, price, minPrice, targetLang };
  }
}

class VAANIAgent {
  constructor() {
    this.parser = new IntentParser();
    this.state = 'idle';
  }

  async processInstruction(text, language = 'en') {
    const langCode = window.i18n ? window.i18n.currentLang : language;
    const localParsed = this.parser.parse(text, langCode);

    // Handle direct UI navigation/control intents cleanly
    if (localParsed.intent === 'GENERATE_PROMOTION') {
      const pname = localParsed.entities.productName || '';
      return {
        intent: 'GENERATE_PROMOTION',
        summary: pname ? `Create promotion for "${pname}"` : 'Open Promotional Studio',
        actions: [
          { type: 'send_promotion', label: 'Open Promotional Studio', value: pname ? `Preselect ${pname} with original product photo` : 'Select a product to promote' },
        ],
        response: pname
          ? `Opening Promotional Studio for ${pname} using your original product photo.`
          : 'Opening Promotional Studio. Please select a product.',
        entities: localParsed.entities,
        directAction: { type: 'OPEN_PROMOTIONS', productName: pname },
      };
    }

    if (localParsed.intent === 'OPEN_STOREFRONT') {
      return {
        intent: 'OPEN_STOREFRONT',
        summary: 'Open your public customer storefront',
        actions: [{ type: 'info', label: 'Open Storefront', value: 'Launch customer store page' }],
        response: 'Opening your public VAANI storefront now.',
        entities: localParsed.entities,
        directAction: { type: 'OPEN_STOREFRONT' },
      };
    }

    if (localParsed.intent === 'CHANGE_LANGUAGE' && localParsed.entities.targetLang) {
      const tl = localParsed.entities.targetLang;
      return {
        intent: 'CHANGE_LANGUAGE',
        summary: `Switch language to ${tl.toUpperCase()}`,
        actions: [{ type: 'info', label: 'Change Language', value: tl.toUpperCase() }],
        response: `Switching VAANI language to ${tl.toUpperCase()}.`,
        entities: localParsed.entities,
        directAction: { type: 'CHANGE_LANGUAGE', lang: tl },
      };
    }

    if (localParsed.intent === 'CHECK_STOCK') {
      return {
        intent: 'CHECK_STOCK',
        summary: 'Check product inventory',
        actions: [{ type: 'update_stock', label: 'Open Inventory', value: 'View stock levels & alerts' }],
        response: 'Opening your Inventory so you can review stock levels.',
        entities: localParsed.entities,
        directAction: { type: 'NAVIGATE', screen: 'inventory' },
      };
    }

    if (localParsed.intent === 'GET_INSIGHTS') {
      return {
        intent: 'GET_INSIGHTS',
        summary: 'View Business Insights',
        actions: [{ type: 'info', label: 'Open Insights', value: 'View revenue, orders & sales chart' }],
        response: 'Opening Business Insights with your sales and order analytics.',
        entities: localParsed.entities,
        directAction: { type: 'NAVIGATE', screen: 'insights' },
      };
    }

    if (localParsed.intent === 'CREATE_ORDER' && !localParsed.entities.price) {
      return {
        intent: 'CREATE_ORDER',
        summary: 'View & manage customer orders',
        actions: [{ type: 'create_order', label: 'Open Orders', value: 'Review and update customer orders' }],
        response: 'Opening Orders so you can review and manage customer orders.',
        entities: localParsed.entities,
        directAction: { type: 'NAVIGATE', screen: 'orders' },
      };
    }

    // Backend NLU for ADD_PRODUCT / inventory mutations
    const langMap = { en: 'English', ta: 'Tamil', hi: 'Hindi', kn: 'Kannada', ml: 'Malayalam', te: 'Telugu' };
    try {
      const res = await fetch('/api/voice/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: langMap[langCode] || 'English' }),
      });
      if (res.ok) {
        const data = await res.json();
        return this._formatBackendPlan(data, text, localParsed);
      }
    } catch (_) {}

    return this._buildLocalPlan(text, langCode, localParsed);
  }

  _formatBackendPlan(data, rawText, localParsed) {
    const backendPlan = data.action_plan || {};
    const entities = { ...(data.entities || {}), ...(localParsed.entities || {}) };
    const steps = backendPlan.steps || [];

    const actions = steps.map(s => ({
      type: s.action === 'create_product' ? 'add_product' : 'info',
      label: s.label || s.action,
      value: s.detail || s.description || '',
    }));

    if (entities.min_price || entities.minPrice) {
      const mp = entities.min_price || entities.minPrice;
      actions.push({
        type: 'update_price',
        label: 'Enforce Minimum Price',
        value: `₹${mp} (Buyer AI will never sell below this)`,
      });
    }

    if (actions.length === 0) {
      actions.push({ type: 'info', label: 'VAANI Assistant', value: data.response || rawText });
    }

    return {
      intent: data.intent || localParsed.intent,
      summary: backendPlan.title || `Understood: "${rawText}"`,
      actions,
      response: data.response || 'Here is what I understood. Please confirm to execute.',
      backend_plan: backendPlan,
      entities,
    };
  }

  _buildLocalPlan(text, language, parsed) {
    const { intent, entities } = parsed || this.parser.parse(text, language);
    const actions = [];
    let summary = `Here's what I understood from "${text}"`;
    let response = '';

    if (intent === 'ADD_PRODUCT') {
      const name = entities.productName || 'Murukku';
      const price = entities.price || 150;
      const minPrice = entities.minPrice || Math.round(price * 0.85);
      const qty = entities.quantity || 10;
      const unit = entities.unit || 'box';

      summary = `Add ${name} (${qty} ${unit}s) at ₹${price} each`;
      actions.push({ type: 'add_product', label: 'Create product listing', value: `${name} – ₹${price}/${unit}` });
      actions.push({ type: 'update_stock', label: 'Add inventory', value: `${qty} ${unit}s available` });
      actions.push({ type: 'update_price', label: 'Set minimum price', value: `₹${minPrice} (never sell below this)` });
      response = `Got it! I will list ${qty} ${unit}s of ${name} at ₹${price} each, with a minimum price of ₹${minPrice}. Please confirm.`;

      return {
        intent,
        summary,
        actions,
        response,
        entities,
        backend_plan: {
          intent: 'ADD_PRODUCT',
          entities: { product_name: name, price, min_price: minPrice, quantity: qty, unit },
          steps: [{ action: 'create_product', data: { name, price, min_price: minPrice, stock: qty, unit } }],
        },
      };
    }

    actions.push({ type: 'info', label: 'VAANI Assistant', value: text });
    response = 'I heard your request. Please confirm or try saying "Create a promotion for my Murukku".';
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

window.IntentParser = IntentParser;
window.VAANIAgent = VAANIAgent;
window.BuyerAgent = BuyerAgent;
