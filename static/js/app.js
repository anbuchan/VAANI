// ============================================================================
// VAANI – Main Application Controller (100% wired to index.html & FastAPI)
// ============================================================================

class APIClient {
  constructor(baseUrl = '/api') {
    this.baseUrl = baseUrl;
  }
  async request(method, endpoint, data = null) {
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (data !== null) opts.body = JSON.stringify(data);
    const res = await fetch(`${this.baseUrl}${endpoint}`, opts);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || `Request failed (${res.status})`);
    }
    return res.json();
  }
  get(ep) { return this.request('GET', ep); }
  post(ep, data) { return this.request('POST', ep, data); }
  put(ep, data) { return this.request('PUT', ep, data); }
  delete(ep) { return this.request('DELETE', ep); }
}

class ToastManager {
  show(message, type = 'success', duration = 3200) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    const iconFn = window.lucideIcon || (() => '');
    const icons = {
      success: iconFn('check-circle', 18),
      error: iconFn('alert-triangle', 18),
      info: iconFn('sparkles', 18),
      warning: iconFn('bell', 18),
    };
    toast.innerHTML = `<span class="toast__icon">${icons[type] || iconFn('message-circle', 18)}</span><span class="toast__msg">${message}</span>`;
    toast.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:12px;background:#fff;color:#2D2D2D;box-shadow:0 8px 24px rgba(107,45,139,.18);margin-bottom:8px;border-left:4px solid ' +
      (type === 'error' ? '#F44336' : type === 'warning' ? '#FF9800' : type === 'info' ? '#6B2D8B' : '#4CAF50') + ';';
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity .3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}
window.toast = new ToastManager();

// ----------------------------------------------------------------------------
// Onboarding Manager
// ----------------------------------------------------------------------------
class OnboardingManager {
  constructor(app) {
    this.app = app;
    this.step = 1;
    this.totalSteps = 6;
    this.data = {
      name: '',
      business_name: '',
      business_model: 'home_based',
      business_type: 'Homemade Food & Snacks',
      character: 'meera',
      language: 'ta',
      input_mode: 'voice',
    };
  }

  init() {
    this.showStep(1);
    document.querySelectorAll('.biz-type-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.biz-type-card').forEach(c => c.classList.remove('is-selected'));
        card.classList.add('is-selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        this.data.business_type = card.querySelector('.biz-type-card__name')?.textContent?.trim() || card.dataset.business;
        this.data.character = card.dataset.char || 'vaani';
      });
    });

    document.querySelectorAll('#onboarding .lang-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#onboarding .lang-pill').forEach(p => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
        const lang = pill.dataset.lang || 'en';
        this.data.language = lang;
        if (window.i18n) window.i18n.setLanguage(lang);
      });
    });
  }

  showStep(n) {
    this.step = Math.max(1, Math.min(this.totalSteps, n));
    document.querySelectorAll('.onboarding__step').forEach(s => {
      s.classList.toggle('is-active', Number(s.dataset.step) === this.step);
    });
    document.querySelectorAll('.step-dot').forEach(d => {
      d.classList.toggle('is-active', Number(d.dataset.step) === this.step);
      d.classList.toggle('is-done', Number(d.dataset.step) < this.step);
    });
    const backBtn = document.getElementById('onboardingBack');
    const nextBtn = document.getElementById('onboardingNext');
    if (backBtn) backBtn.style.visibility = this.step === 1 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.textContent = this.step === this.totalSteps ? 'Go to My Dashboard →' : 'Next →';

    if (this.step === 6) this._populateSummary();
  }

  next() {
    if (this.step === 2) {
      const name = document.getElementById('onboardName')?.value?.trim();
      const biz = document.getElementById('onboardBizName')?.value?.trim();
      const model = document.getElementById('onboardBizModel')?.value || 'home_based';
      if (name) this.data.name = name;
      if (biz) this.data.business_name = biz;
      this.data.business_model = model;
    }
    if (this.step === 5) {
      const mode = document.querySelector('input[name="input_mode"]:checked')?.value;
      if (mode) this.data.input_mode = mode;
    }
    if (this.step < this.totalSteps) {
      this.showStep(this.step + 1);
    } else {
      this.complete();
    }
  }

  prev() {
    if (this.step > 1) this.showStep(this.step - 1);
  }

  _populateSummary() {
    const finalName = document.getElementById('onboardFinalName');
    const finalChar = document.getElementById('onboardFinalChar');
    const sumBiz = document.getElementById('summaryBizType');
    const sumLang = document.getElementById('summaryLang');
    const sumMode = document.getElementById('summaryMode');
    if (finalName) finalName.textContent = this.data.name || 'Meera';
    if (sumBiz) sumBiz.textContent = this.data.business_type;
    const langNames = { en: 'English', ta: 'Tamil (தமிழ்)', hi: 'Hindi (हिंदी)', kn: 'Kannada (ಕನ್ನಡ)', ml: 'Malayalam (മലയാളം)', te: 'Telugu (తెలుగు)' };
    if (sumLang) sumLang.textContent = langNames[this.data.language] || 'English';
    if (sumMode) sumMode.textContent = this.data.input_mode === 'voice' ? 'Voice-first' : 'Text';
    if (finalChar && this.app.characterManager) {
      this.app.characterManager.render(this.data.character, finalChar, { showBubble: true });
    }
  }

  async complete() {
    const langNames = { en: 'English', ta: 'Tamil', hi: 'Hindi', kn: 'Kannada', ml: 'Malayalam', te: 'Telugu' };
    const profile = {
      name: this.data.name || 'Meera',
      business_name: this.data.business_name || `${this.data.name || 'Meera'}'s Business`,
      business_type: this.data.business_type,
      business_model: this.data.business_model,
      character: this.data.character,
      language: langNames[this.data.language] || 'Tamil',
      langCode: this.data.language,
      input_mode: this.data.input_mode,
    };
    localStorage.setItem('vaani_profile', JSON.stringify(profile));
    if (window.i18n) window.i18n.setLanguage(this.data.language);

    try {
      await this.app.api.put('/entrepreneur', {
        name: profile.name,
        business_name: profile.business_name,
        business_type: profile.business_type,
        language: profile.language,
        character: profile.character,
      });
    } catch (_) {}

    this.app.entrepreneur = { ...this.app.entrepreneur, ...profile };
    window.toast.show(`Welcome, ${profile.name}! Your VAANI workspace is ready.`, 'success');
    this.app.showScreen('dashboard');
  }
}

// ----------------------------------------------------------------------------
// Voice Assistant
// ----------------------------------------------------------------------------
class VoiceAssistant {
  constructor(app) {
    this.app = app;
    this.isListening = false;
    this.recognition = null;
    this.synthesis = window.speechSynthesis || null;
    this.state = 'idle';
    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    this.recognition = new SR();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.onresult = (e) => {
      const transcript = Array.from(e.results).map(r => r[0].transcript).join('');
      const input = document.getElementById('voiceTextInput');
      if (input) input.value = transcript;
      if (e.results[e.results.length - 1].isFinal) {
        this.stopListening();
        this.processText(transcript);
      }
    };
    this.recognition.onerror = (event) => {
      this.isListening = false;
      if (this.recognition) { try { this.recognition.stop(); } catch (_) {} }
      const errMsg = event?.error === 'not-allowed'
        ? 'Microphone permission denied — please allow mic access or type below.'
        : 'Voice capture unavailable — you can type your instruction below.';
      this.setState('error', errMsg);
      window.toast.show(errMsg, 'warning');
    };
    this.recognition.onend = () => {
      if (this.isListening) this.stopListening();
    };
  }

  toggleListening() {
    if (this.isListening) this.stopListening();
    else this.startListening();
  }

  startListening() {
    if (!this.recognition) {
      window.toast.show('Browser speech recognition not supported here — running demo voice input or type below!', 'info');
      const input = document.getElementById('voiceTextInput');
      if (input) input.focus();
      return;
    }
    this.recognition.lang = this.app.getLangCode();
    this.isListening = true;
    this.setState('listening', 'Listening... Speak naturally');
    try { this.recognition.start(); } catch (_) { this.stopListening(); }
  }

  stopListening() {
    this.isListening = false;
    if (this.recognition) {
      try { this.recognition.stop(); } catch (_) {}
    }
    if (this.state === 'listening') this.setState('idle', 'Tap the microphone or type below');
  }

  setState(state, statusText) {
    this.state = state;
    const textEl = document.getElementById('voiceStateText');
    const indEl = document.getElementById('voiceStateIndicator');
    const waveEl = document.getElementById('voiceWaveform');
    const micBtn = document.getElementById('voiceMicBtn');
    if (textEl && statusText) textEl.textContent = statusText;
    if (indEl) indEl.dataset.state = state;
    if (waveEl) waveEl.classList.toggle('is-active', state === 'listening' || state === 'processing');
    if (micBtn) micBtn.classList.toggle('is-listening', state === 'listening');
  }

  appendMessage(sender, text) {
    const conv = document.getElementById('voiceConversation');
    if (!conv) return;
    const bubble = document.createElement('div');
    bubble.className = `voice-bubble voice-bubble--${sender}`;
    bubble.style.cssText = sender === 'user'
      ? 'align-self:flex-end;background:#E8456A;color:#fff;padding:10px 14px;border-radius:16px 16px 4px 16px;margin:6px 0;max-width:85%;font-size:.9rem;'
      : 'align-self:flex-start;background:#fff;color:#2D2D2D;border:1px solid rgba(107,45,139,.18);padding:10px 14px;border-radius:16px 16px 16px 4px;margin:6px 0;max-width:88%;font-size:.9rem;';
    bubble.textContent = text;
    conv.appendChild(bubble);
    conv.scrollTop = conv.scrollHeight;
  }

  async processText(text) {
    const clean = (text || '').trim();
    if (!clean) return;
    this.appendMessage('user', clean);
    this.setState('processing', 'Understanding your instruction...');

    try {
      const plan = await this.app.agent.processInstruction(clean);
      this.app.pendingActionPlan = plan;
      this.appendMessage('vaani', plan.response);
      this.speak(plan.response);
      this.showActionPlan(plan);
      this.setState('confirming', 'Please review & confirm');
    } catch (e) {
      window.toast.show('Could not process instruction: ' + e.message, 'error');
      this.setState('idle', 'Tap the microphone to try again');
    }
  }

  showActionPlan(plan) {
    const panel = document.getElementById('voiceActionPlan');
    const stepsEl = document.getElementById('actionPlanSteps');
    if (!panel || !stepsEl) return;
    panel.hidden = false;
    stepsEl.innerHTML = (plan.actions || []).map(a => `
      <div class="action-plan-step" style="display:flex;justify-content:space-between;gap:12px;padding:10px 12px;background:#FAF0E6;border-radius:10px;margin-bottom:8px;">
        <strong style="color:#6B2D8B;">${a.label}</strong>
        <span style="color:#2D2D2D;">${a.value || ''}</span>
      </div>
    `).join('');
  }

  async confirmPlan() {
    if (!this.app.pendingActionPlan) return;
    this.setState('responding', 'Executing approved actions...');
    try {
      await this.app.agent.executeActionPlan(this.app.pendingActionPlan, true);
      this.app.pendingActionPlan = null;
      const panel = document.getElementById('voiceActionPlan');
      if (panel) panel.hidden = true;
      this.appendMessage('vaani', 'Done! Your business inventory and listings are updated.');
      window.toast.show('Action confirmed and executed!', 'success');
      await this.app.refreshAllData();
      this.setState('idle', 'Completed! Tap mic for next instruction');
    } catch (e) {
      window.toast.show('Execution failed: ' + e.message, 'error');
      this.setState('confirming', 'Please try confirming again');
    }
  }

  cancelPlan() {
    this.app.pendingActionPlan = null;
    const panel = document.getElementById('voiceActionPlan');
    if (panel) panel.hidden = true;
    this.appendMessage('vaani', 'Cancelled. Nothing was changed.');
    this.setState('idle', 'Cancelled — tap mic anytime');
  }

  speak(text) {
    if (!this.synthesis || !text) return;
    try {
      if (this.synthesis.speaking) this.synthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.app.getLangCode();
      u.rate = parseFloat(document.getElementById('voiceSpeed')?.value || '1');
      this.synthesis.speak(u);
    } catch (_) {}
  }
}

// ----------------------------------------------------------------------------
// Product, Order, Inventory, Promotion Managers
// ----------------------------------------------------------------------------
class ProductManager {
  constructor(app) { this.app = app; this.editingId = null; }

  async load() {
    try {
      const products = await this.app.api.get('/products');
      this.app.products = Array.isArray(products) ? products : (products.products || []);
      this.render(this.app.products);
    } catch (e) {
      window.toast.show('Failed to load products', 'error');
    }
  }

  render(list) {
    const grid = document.getElementById('productsGrid');
    const empty = document.getElementById('productsEmpty');
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    grid.innerHTML = list.map(p => `
      <article class="product-card" style="background:#fff;border-radius:16px;padding:16px;box-shadow:0 4px 16px rgba(107,45,139,.08);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <span style="font-size:.75rem;background:#F3E5F5;color:#6B2D8B;padding:3px 10px;border-radius:20px;font-weight:600;">${p.category || 'Product'}</span>
          <span style="font-size:.78rem;color:${p.stock <= 5 ? '#E8456A' : '#4CAF50'};font-weight:600;">${p.stock} ${p.unit || 'units'}</span>
        </div>
        <h3 style="margin:4px 0 0;font-size:1.05rem;color:#2D2D2D;">${p.name}</h3>
        <p style="margin:0;font-size:.85rem;color:#555;flex:1;">${p.description || ''}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid #f0e8f5;">
          <div>
            <strong style="font-size:1.1rem;color:#6B2D8B;">₹${p.price}</strong>
            <div style="font-size:.72rem;color:#777;">Min: ₹${p.min_price ?? p.price}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn--ghost btn--xs" data-action="edit-product" data-id="${p.id}">Edit</button>
            <button class="btn btn--ghost btn--xs" data-action="delete-product" data-id="${p.id}" style="color:#E8456A;">Delete</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  openForm(product = null) {
    this.editingId = product ? product.id : null;
    const title = document.getElementById('productFormTitle');
    if (title) title.textContent = product ? `Edit ${product.name}` : 'Add New Product';
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
    setVal('productName', product?.name || '');
    setVal('productDesc', product?.description || '');
    setVal('productCategory', product?.category || 'Snacks');
    setVal('productPrice', product?.price || '');
    setVal('productMinPrice', product?.min_price || '');
    setVal('productStock', product?.stock ?? '');
    const avail = document.getElementById('productAvailable');
    if (avail) avail.checked = product ? product.available !== false : true;
    this.app.showScreen('product-form');
  }

  async saveForm() {
    const name = document.getElementById('productName')?.value?.trim();
    const price = parseFloat(document.getElementById('productPrice')?.value || '0');
    const minPriceRaw = document.getElementById('productMinPrice')?.value;
    const min_price = minPriceRaw ? parseFloat(minPriceRaw) : Math.round(price * 0.85);
    const stock = parseInt(document.getElementById('productStock')?.value || '0', 10);
    const category = document.getElementById('productCategory')?.value || 'Snacks';
    const description = document.getElementById('productDesc')?.value?.trim() || `Homemade ${name} crafted with care.`;
    const available = document.getElementById('productAvailable')?.checked ?? true;

    if (!name || price <= 0) {
      window.toast.show('Please enter a valid product name and selling price.', 'error');
      return;
    }
    if (min_price > price) {
      window.toast.show('Minimum price cannot be higher than selling price.', 'error');
      return;
    }

    const payload = { name, description, category, price, min_price, stock: Math.max(0, stock), available };
    try {
      if (this.editingId) {
        await this.app.api.put(`/products/${this.editingId}`, payload);
        window.toast.show(`${name} updated!`, 'success');
      } else {
        await this.app.api.post('/products', payload);
        window.toast.show(`${name} added to your store!`, 'success');
      }
      await this.app.refreshAllData();
      this.app.showScreen('products');
    } catch (e) {
      window.toast.show('Error saving product: ' + e.message, 'error');
    }
  }

  async deleteProduct(id) {
    try {
      await this.app.api.delete(`/products/${id}`);
      window.toast.show('Product removed.', 'info');
      await this.app.refreshAllData();
    } catch (e) {
      window.toast.show('Could not delete product: ' + e.message, 'error');
    }
  }

  generateDescription() {
    const name = document.getElementById('productName')?.value?.trim() || 'Homemade item';
    const cat = document.getElementById('productCategory')?.value || 'Handmade';
    const desc = `Freshly made ${name} (${cat}) prepared hygienically using traditional recipes and quality ingredients. Direct from our women-led kitchen/studio.`;
    const el = document.getElementById('productDesc');
    if (el) el.value = desc;
    window.toast.show('AI description generated!', 'success');
  }
}

class OrderManager {
  constructor(app) { this.app = app; this.filter = 'all'; }

  async load() {
    try {
      const orders = await this.app.api.get('/orders');
      this.app.orders = Array.isArray(orders) ? orders : (orders.orders || []);
      this.render();
    } catch (e) {
      window.toast.show('Failed to load orders', 'error');
    }
  }

  render() {
    const listEl = document.getElementById('ordersList');
    const emptyEl = document.getElementById('ordersEmpty');
    if (!listEl) return;

    const filtered = this.filter === 'all'
      ? this.app.orders
      : this.app.orders.filter(o => o.status === this.filter);

    if (!filtered.length) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    const statuses = ['new', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'];
    listEl.innerHTML = filtered.map(o => `
      <div class="order-card" style="background:#fff;border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:0 4px 14px rgba(107,45,139,.08);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong>${o.customer_name}</strong>
          <span class="badge" style="padding:4px 10px;border-radius:20px;font-size:.75rem;background:#F3E5F5;color:#6B2D8B;text-transform:capitalize;">${o.status}</span>
        </div>
        <div style="font-size:.9rem;color:#444;margin-bottom:10px;">
          ${o.product_name} × ${o.quantity} · <strong>₹${o.amount}</strong> · <span style="color:#777;">${o.date || ''}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span style="font-size:.8rem;color:#666;display:inline-flex;align-items:center;gap:6px;">${window.lucideIcon ? window.lucideIcon('phone', 14) : ''} ${o.customer_phone || ''}</span>
          <select class="form-input" style="max-width:160px;padding:6px 10px;font-size:.85rem;" data-order-status="${o.id}">
            ${statuses.map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-order-status]').forEach(sel => {
      sel.addEventListener('change', () => this.updateStatus(sel.dataset.orderStatus, sel.value));
    });
  }

  async updateStatus(orderId, status) {
    try {
      await this.app.api.put(`/orders/${orderId}/status`, { status });
      window.toast.show(`Order marked as ${status}`, 'success');
      await this.app.refreshAllData();
    } catch (e) {
      window.toast.show('Could not update order: ' + e.message, 'error');
    }
  }
}

class InventoryManager {
  constructor(app) { this.app = app; }

  async load() {
    try {
      const data = await this.app.api.get('/inventory');
      const items = data.products || [];
      this.render(items, data.low_stock_alerts || []);
    } catch (e) {
      window.toast.show('Failed to load inventory', 'error');
    }
  }

  render(items, alerts) {
    const tbody = document.getElementById('inventoryTableBody');
    const banner = document.getElementById('lowStockBanner');
    const countEl = document.getElementById('lowStockCount');
    if (banner && countEl) {
      banner.hidden = alerts.length === 0;
      countEl.textContent = `${alerts.length} low-stock item(s)`;
    }
    if (!tbody) return;
    tbody.innerHTML = items.map(p => `
      <tr>
        <td><strong>${p.name}</strong><div style="font-size:.75rem;color:#777;">₹${p.price} (min ₹${p.min_price ?? p.price})</div></td>
        <td><strong style="color:${p.stock <= 5 ? '#E8456A' : '#2D2D2D'};">${p.stock}</strong> ${p.unit || 'units'}</td>
        <td>
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="btn btn--ghost btn--xs" data-action="adjust-stock" data-id="${p.id}" data-delta="-1" ${p.stock <= 0 ? 'disabled' : ''}>−1</button>
            <button class="btn btn--ghost btn--xs" data-action="adjust-stock" data-id="${p.id}" data-delta="5">+5</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  async adjustStock(productId, delta) {
    try {
      await this.app.api.put(`/inventory/${productId}`, { delta });
      window.toast.show('Stock updated!', 'success');
      await this.app.refreshAllData();
    } catch (e) {
      window.toast.show(e.message, 'error');
    }
  }
}

class PromotionStudio {
  constructor(app) {
    this.app = app;
    this.lastPoster = null;
  }

  populateProducts() {
    const sel = document.getElementById('promoProductSelect');
    if (!sel) return;
    sel.innerHTML = (this.app.products || []).map(p =>
      `<option value="${p.id}">${p.name} (₹${p.price})</option>`
    ).join('');
  }

  async generate() {
    const productId = document.getElementById('promoProductSelect')?.value;
    if (!productId) {
      window.toast.show('Please add or select a product first.', 'warning');
      return;
    }
    const template = document.querySelector('.template-card.is-selected')?.dataset?.template || 'festive';
    const lang = document.querySelector('[name="promo_lang"]:checked')?.value || 'Tamil';
    try {
      const poster = await this.app.api.post('/promotions/poster', { product_id: productId, template, language: lang });
      this.lastPoster = poster;
      this.drawCanvas(poster);
      window.toast.show('Promotional poster generated!', 'success');
    } catch (e) {
      window.toast.show('Could not generate poster: ' + e.message, 'error');
    }
  }

  drawCanvas(poster) {
    const canvas = document.getElementById('posterCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width = 600;
    const h = canvas.height = 760;
    const content = poster.content || poster;
    const design = poster.design || poster;

    ctx.fillStyle = design.background || '#6B2D8B';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FDF8F3';
    ctx.fillRect(24, 24, w - 48, h - 48);

    ctx.fillStyle = '#6B2D8B';
    ctx.fillRect(24, 24, w - 48, 130);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(content.business_name || 'Meera Homemade Snacks', w / 2, 85);
    ctx.font = '16px Inter, sans-serif';
    ctx.fillStyle = '#F4C842';
    ctx.fillText('WOMEN-LED LOCAL BUSINESS · POWERED BY VAANI', w / 2, 122);

    ctx.fillStyle = '#2D2D2D';
    ctx.font = 'bold 42px Poppins, sans-serif';
    ctx.fillText(content.product_name || 'Murukku', w / 2, 270);

    ctx.fillStyle = '#E8456A';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 110, 310, 220, 74, 37);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Poppins, sans-serif';
    const priceText = String(content.price || '₹150').startsWith('₹') ? content.price : `₹${content.price}`;
    ctx.fillText(priceText, w / 2, 358);

    ctx.fillStyle = '#444444';
    ctx.font = '20px Inter, sans-serif';
    const desc = content.headline || 'Freshly prepared with traditional care!';
    ctx.fillText(desc.slice(0, 44), w / 2, 455);
    if (desc.length > 44) ctx.fillText(desc.slice(44, 88), w / 2, 488);

    ctx.fillStyle = '#4CAF50';
    ctx.fillRect(60, 590, w - 120, 76);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText(content.cta || 'Order Now via VAANI Store', w / 2, 636);
  }

  download() {
    const canvas = document.getElementById('posterCanvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `vaani-poster-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    window.toast.show('Poster downloaded!', 'success');
  }

  shareWhatsApp() {
    const p = this.lastPoster;
    const c = p ? (p.content || p) : null;
    const bizId = this.app.entrepreneur?.business_id || 'biz-meera-001';
    const storeUrl = `${window.location.origin}/storefront/${bizId}`;
    const msg = c
      ? `✨ *${c.business_name}* ✨\n${c.product_name} — ${c.price}\n${c.headline || ''}\nOrder online: ${storeUrl}`
      : `Visit my store powered by VAANI: ${storeUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }
}

// ----------------------------------------------------------------------------
// Main Application Controller
// ----------------------------------------------------------------------------
class VAANIApp {
  constructor() {
    this.api = new APIClient('/api');
    this.characterManager = new CharacterManager();
    this.agent = new VAANIAgent();
    this.onboarding = new OnboardingManager(this);
    this.voice = new VoiceAssistant(this);
    this.productMgr = new ProductManager(this);
    this.orderMgr = new OrderManager(this);
    this.inventoryMgr = new InventoryManager(this);
    this.promoStudio = new PromotionStudio(this);

    this.entrepreneur = null;
    this.products = [];
    this.orders = [];
    this.pendingActionPlan = null;
    this.currentScreen = 'welcome';
  }

  async init() {
    this.characterManager.renderAllPlaceholders();
    this.onboarding.init();
    this._bindGlobalEvents();

    const saved = localStorage.getItem('vaani_profile');
    if (saved) {
      try {
        this.entrepreneur = JSON.parse(saved);
      } catch (_) {}
    }

    // Default to English unless user explicitly chose another supported language
    const savedLang = localStorage.getItem('vaani_lang') || 'en';
    if (window.i18n) {
      window.i18n.setLanguage(savedLang);
      document.querySelectorAll('.lang-pill[data-lang]').forEach(p => {
        const isMatch = p.dataset.lang === savedLang;
        p.classList.toggle('active', isMatch);
        p.classList.toggle('is-active', isMatch);
        p.classList.toggle('is-selected', isMatch);
      });
    }

    await this.refreshAllData();

    const hashScreen = window.location.hash.replace('#', '');
    if (hashScreen && document.getElementById(hashScreen)) {
      this.showScreen(hashScreen);
    } else {
      this.showScreen('welcome');
    }
  }

  getLangCode() {
    const map = { en: 'en-IN', ta: 'ta-IN', hi: 'hi-IN', kn: 'kn-IN', ml: 'ml-IN', te: 'te-IN' };
    const code = window.i18n ? window.i18n.currentLang : 'en';
    return map[code] || 'en-IN';
  }

  showScreen(screenId) {
    const target = document.getElementById(screenId);
    if (!target) return;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    target.classList.add('active');
    this.currentScreen = screenId;

    const showNav = !['welcome', 'onboarding'].includes(screenId);
    const bottomNav = document.getElementById('bottomNav');
    if (bottomNav) bottomNav.style.display = showNav ? 'flex' : 'none';
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.style.display = showNav ? 'flex' : 'none';

    document.querySelectorAll('[data-screen]').forEach(el => {
      const match = el.dataset.screen === screenId;
      el.classList.toggle('active', match);
      el.classList.toggle('is-active', match);
      if (match) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });

    if (screenId === 'products') this.productMgr.load();
    if (screenId === 'orders') this.orderMgr.load();
    if (screenId === 'inventory') this.inventoryMgr.load();
    if (screenId === 'promotions') this.promoStudio.populateProducts();
    if (screenId === 'insights') this.loadInsights();
    if (screenId === 'discovery') this.loadDiscovery();
    if (screenId === 'settings') this.loadSettings();
    window.scrollTo(0, 0);
  }

  async refreshAllData() {
    try {
      const [ent, metrics, activity] = await Promise.all([
        this.api.get('/entrepreneur'),
        this.api.get('/dashboard/metrics'),
        this.api.get('/dashboard/activity'),
      ]);
      if (ent) {
        this.entrepreneur = { ...ent, ...(this.entrepreneur || {}), business_id: ent.business_id };
        this._syncProfileUI();
      }
      if (metrics) this._renderMetrics(metrics);
      if (activity) this._renderActivity(activity.activities || []);
      await Promise.all([this.productMgr.load(), this.orderMgr.load(), this.inventoryMgr.load()]);
      this.promoStudio.populateProducts();
    } catch (e) {
      console.warn('Refresh partial:', e.message);
    }
  }

  _syncProfileUI() {
    const name = this.entrepreneur?.name || 'Meera';
    const biz = this.entrepreneur?.business_name || 'Meera Homemade Snacks';
    const charKey = this.entrepreneur?.character || 'meera';
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('dashGreetName', `${name}!`);
    set('sidebarUserName', name);
    set('sidebarBizName', biz);
    set('myBizProfileName', biz);
    set('myBizCategory', this.entrepreneur?.business_type || 'Homemade Food');
    const link = `${window.location.origin}/storefront/${this.entrepreneur?.business_id || 'biz-meera-001'}`;
    const linkEl = document.getElementById('myBizLink');
    if (linkEl) linkEl.value = link;
    const shareInput = document.getElementById('shareLinkInput');
    if (shareInput) shareInput.value = link;

    ['dashboardChar', 'myBizChar', 'voiceChar'].forEach(id => {
      this.characterManager.render(charKey, id, { showBubble: id === 'dashboardChar' });
    });
    const sidebarAvatar = document.querySelector('#sidebarUser .char-display');
    if (sidebarAvatar) this.characterManager.render(charKey, sidebarAvatar);
    const profileAvatar = document.querySelector('#profileBtn .char-display');
    if (profileAvatar) this.characterManager.render(charKey, profileAvatar);
  }

  _animateCounter(id, target, prefix = '') {
    const el = document.getElementById(id);
    if (!el) return;
    const end = Number(target) || 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || end === 0) {
      el.textContent = prefix + end.toLocaleString('en-IN');
      return;
    }
    const startTime = performance.now();
    const duration = 420;
    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(end * eased);
      el.textContent = prefix + val.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  _renderMetrics(m) {
    this._animateCounter('statProducts', m.totalProducts ?? 0);
    this._animateCounter('statActiveOrders', m.ordersToday ?? 0);
    this._animateCounter('statCompleted', m.completedOrders ?? 0);
    this._animateCounter('statRevenue', m.revenue ?? 0, '₹');
    this._animateCounter('statLowStock', m.lowStock ?? 0);
    this._animateCounter('statEnquiries', m.enquiries ?? 0);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('sidebarOrderCount', m.ordersToday ?? 0);
    set('navOrderBadge', m.ordersToday ?? 0);
  }

  _renderActivity(items) {
    const feed = document.getElementById('activityFeed');
    if (!feed || !items.length) return;
    feed.innerHTML = items.map(a => `
      <li class="activity-item" role="listitem">
        <div class="activity-item__icon">${window.lucideIcon ? window.lucideIcon(a.type === 'stock' ? 'alert-triangle' : 'shopping-bag', 18) : ''}</div>
        <div class="activity-item__content">
          <strong class="activity-item__title">${a.message}</strong>
          <span class="activity-item__meta">${a.timestamp || 'Just now'}</span>
        </div>
      </li>
    `).join('');
  }

  async loadInsights() {
    try {
      const data = await this.api.get('/insights');
      const summary = data.summary || data;
      const rev = summary.total_revenue ?? data.sales_total ?? 0;
      const ord = summary.total_orders ?? data.total_orders ?? 0;
      const best = data.best_sellers?.[0]?.product_name || data.best_sellers?.[0]?.name || 'Murukku';
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set('insightRevenue', `₹${Number(rev).toLocaleString('en-IN')}`);
      set('insightOrders', ord);
      set('insightBestSeller', best);
      set('insightThisMonth', `₹${Number(rev).toLocaleString('en-IN')}`);

      const chart = document.getElementById('salesBarChart');
      if (chart && data.revenue_by_day) {
        const entries = Object.entries(data.revenue_by_day);
        const max = Math.max(...entries.map(([, v]) => v), 1);
        chart.innerHTML = `<div style="display:flex;align-items:flex-end;gap:12px;height:160px;padding:16px 12px 8px;">` +
          entries.map(([d, v], idx) => `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;">
              <span style="font-size:.72rem;font-weight:600;color:#6D28D9;">₹${v}</span>
              <div class="chart-bar-animated" style="width:100%;height:${Math.max(14, Math.round((v / max) * 100))}px;background:linear-gradient(180deg,#8B5CF6,#6D28D9);border-radius:8px 8px 0 0;animation-delay:${idx * 60}ms;"></div>
              <span style="font-size:.72rem;color:#57534E;">${d.slice(5)}</span>
            </div>`).join('') + `</div>`;
      }
    } catch (_) {}
  }

  async loadDiscovery(filterCategory = 'all') {
    try {
      if (!this._discoveryCache) {
        this._discoveryCache = await this.api.get('/discovery');
      }
      const list = (this._discoveryCache || []).filter(b => {
        if (filterCategory === 'all') return true;
        return (b.business_type || '').toLowerCase().includes(filterCategory);
      });
      const grid = document.getElementById('discoveryGrid');
      if (!grid) return;
      if (!list.length) {
        grid.innerHTML = `<div style="padding:28px;text-align:center;color:#57534E;background:#fff;border-radius:16px;border:1px solid #E7E5E4;">No businesses found in this category yet.</div>`;
        return;
      }
      grid.innerHTML = list.map(b => `
        <article class="discovery-card" style="background:#fff;border-radius:16px;padding:18px;border:1px solid #E7E5E4;box-shadow:0 4px 16px rgba(20,20,22,.04);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="color:#6D28D9;font-size:1.05rem;">${b.business_name}</strong>
            <span style="font-size:.75rem;background:#F5F3FF;color:#6D28D9;padding:3px 10px;border-radius:12px;font-weight:600;">${b.business_type}</span>
          </div>
          <p style="margin:4px 0;font-size:.85rem;color:#57534E;display:flex;align-items:center;gap:6px;">Owner: ${b.owner_name || b.entrepreneur_name || 'Meera'} · ${window.lucideIcon ? window.lucideIcon('map-pin', 14) : ''} ${b.location || 'Chennai, Tamil Nadu'}</p>
          <p style="margin:6px 0 14px;font-size:.82rem;color:#78716C;">Top items: ${(b.top_products && b.top_products.length) ? b.top_products.map(p => `${p.name} (₹${p.price})`).join(', ') : `${b.product_count || 0} products listed`}</p>
          <a href="/storefront/${b.business_id}" class="btn btn--primary btn--sm" target="_blank">Visit Storefront →</a>
        </article>
      `).join('');
    } catch (_) {}
  }

  loadSettings() {
    if (!this.entrepreneur) return;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    set('settingName', this.entrepreneur.name);
    set('settingBizName', this.entrepreneur.business_name);
    set('settingPhone', this.entrepreneur.phone);
  }

  async saveSettings() {
    const name = document.getElementById('settingName')?.value?.trim();
    const business_name = document.getElementById('settingBizName')?.value?.trim();
    const phone = document.getElementById('settingPhone')?.value?.trim();
    const character = document.querySelector('[name="user_character"]:checked')?.value || 'meera';
    try {
      const updated = await this.api.put('/entrepreneur', { name, business_name, phone, character });
      this.entrepreneur = { ...this.entrepreneur, ...updated };
      localStorage.setItem('vaani_profile', JSON.stringify(this.entrepreneur));
      this._syncProfileUI();
      window.toast.show('Settings saved!', 'success');
    } catch (e) {
      window.toast.show('Could not save settings: ' + e.message, 'error');
    }
  }

  _bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const screenBtn = e.target.closest('[data-screen]');
      if (screenBtn && screenBtn.dataset.screen) {
        const target = screenBtn.dataset.screen;
        if (target === 'more') {
          const menu = document.getElementById('more-menu');
          if (menu) menu.hidden = !menu.hidden;
          return;
        }
        const menu = document.getElementById('more-menu');
        if (menu) menu.hidden = true;
        this.showScreen(target);
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.action;

      if (action === 'start-journey') { this.showScreen('onboarding'); }
      else if (action === 'explore-vaani' || action === 'skip-to-login') { this.showScreen('dashboard'); }
      else if (action === 'onboarding-next') { this.onboarding.next(); }
      else if (action === 'onboarding-back') { this.onboarding.prev(); }
      else if (action === 'onboarding-skip') { this.showScreen('dashboard'); }
      else if (action === 'open-voice') { this.showScreen('voice'); }
      else if (action === 'toggle-listening') { this.voice.toggleListening(); }
      else if (action === 'send-text') {
        const inp = document.getElementById('voiceTextInput');
        if (inp && inp.value.trim()) { this.voice.processText(inp.value.trim()); inp.value = ''; }
      }
      else if (action === 'use-example') {
        const text = actionBtn.dataset.example || actionBtn.textContent.replace(/^"|"$/g, '').trim();
        this.showScreen('voice');
        this.voice.processText(text);
      }
      else if (action === 'show-notifications') {
        window.toast.show('2 updates: New order from Kavitha Rajan & Murukku stock active!', 'info');
      }
      else if (action === 'confirm-plan') { this.voice.confirmPlan(); }
      else if (action === 'cancel-plan') { this.voice.cancelPlan(); }
      else if (action === 'add-product') { this.productMgr.openForm(null); }
      else if (action === 'edit-product') {
        const prod = this.products.find(p => p.id === actionBtn.dataset.id);
        if (prod) this.productMgr.openForm(prod);
      }
      else if (action === 'delete-product') { this.productMgr.deleteProduct(actionBtn.dataset.id); }
      else if (action === 'ai-generate-desc') { this.productMgr.generateDescription(); }
      else if (action === 'save-product' || action === 'submit-product') { e.preventDefault(); this.productMgr.saveForm(); }
      else if (action === 'adjust-stock') {
        this.inventoryMgr.adjustStock(actionBtn.dataset.id, parseInt(actionBtn.dataset.delta, 10));
      }
      else if (action === 'make-poster') { this.showScreen('promotions'); }
      else if (action === 'generate-poster') { this.promoStudio.generate(); }
      else if (action === 'download-poster') { this.promoStudio.download(); }
      else if (action === 'share-whatsapp' || action === 'whatsapp-share-profile') { this.promoStudio.shareWhatsApp(); }
      else if (action === 'update-stock') { this.showScreen('inventory'); }
      else if (action === 'view-insights') { this.showScreen('insights'); }
      else if (action === 'view-orders') { this.showScreen('orders'); }
      else if (action === 'share-business' || action === 'copy-biz-link' || action === 'copy-link') {
        const bizId = this.entrepreneur?.business_id || 'biz-meera-001';
        const url = `${window.location.origin}/storefront/${bizId}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        window.toast.show(`Store link copied! Opening storefront...`, 'success');
        this.showScreen('discovery');
      }
      else if (action === 'save-profile') { this.saveSettings(); }
      else if (action === 'go-back') { this.showScreen('dashboard'); }
      else if (action === 'show-more-menu') {
        const m = document.getElementById('more-menu');
        if (m) m.hidden = !m.hidden;
      }
      else if (action === 'close-more-menu') {
        const m = document.getElementById('more-menu');
        if (m) m.hidden = true;
      }
      else if (action === 'close-sidebar') {
        document.getElementById('sidebar')?.classList.remove('is-open', 'open');
        document.getElementById('sidebarBackdrop')?.classList.add('hidden');
      }
    });

    // Mobile sidebar open/close buttons
    const openSidebarBtn = document.getElementById('sidebarOpenBtn');
    if (openSidebarBtn) {
      openSidebarBtn.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.add('is-open', 'open');
        document.getElementById('sidebarBackdrop')?.classList.remove('hidden');
      });
    }
    const closeSidebarBtn = document.getElementById('sidebarToggle');
    if (closeSidebarBtn) {
      closeSidebarBtn.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.remove('is-open', 'open');
        document.getElementById('sidebarBackdrop')?.classList.add('hidden');
      });
    }

    // Welcome, Dashboard & Settings language pills (global sync)
    document.querySelectorAll('.lang-pill[data-lang]').forEach(pill => {
      pill.addEventListener('click', () => {
        const lang = pill.dataset.lang;
        if (!lang) return;
        document.querySelectorAll('.lang-pill[data-lang]').forEach(p => {
          const isMatch = p.dataset.lang === lang;
          p.classList.toggle('active', isMatch);
          p.classList.toggle('is-active', isMatch);
          p.classList.toggle('is-selected', isMatch);
          if (p.hasAttribute('aria-pressed')) p.setAttribute('aria-pressed', String(isMatch));
        });
        if (window.i18n) window.i18n.setLanguage(lang);
        window.toast.show(`Language switched to ${lang.toUpperCase()}`, 'info');
      });
    });

    // Order filter tabs
    document.querySelectorAll('#orders .filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#orders .filter-tab').forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        this.orderMgr.filter = tab.dataset.filter || 'all';
        this.orderMgr.render();
      });
    });

    // Discovery category filter chips
    document.querySelectorAll('#discovery .filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#discovery .filter-chip').forEach(c => {
          c.classList.remove('active', 'is-active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('active', 'is-active');
        chip.setAttribute('aria-pressed', 'true');
        this.loadDiscovery(chip.dataset.filter || 'all');
      });
    });

    // Live Product Form Preview
    const pNameInput = document.getElementById('productName');
    const pPriceInput = document.getElementById('productPrice');
    if (pNameInput) {
      pNameInput.addEventListener('input', () => {
        const prev = document.getElementById('productPreviewName');
        if (prev) prev.textContent = pNameInput.value.trim() || 'Product Name';
      });
    }
    if (pPriceInput) {
      pPriceInput.addEventListener('input', () => {
        const prev = document.getElementById('productPreviewPrice');
        if (prev) prev.textContent = pPriceInput.value ? `₹${pPriceInput.value}` : '₹0';
      });
    }

    // Hash navigation support (#welcome, #dashboard, etc.)
    window.addEventListener('hashchange', () => {
      const target = window.location.hash.replace('#', '');
      if (target && document.getElementById(target)) {
        this.showScreen(target);
      }
    });

    // Global Escape key closes modals, bottom sheets, and mobile sidebar
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.getElementById('action-modal')?.classList.add('hidden');
      const more = document.getElementById('more-menu');
      if (more) more.hidden = true;
      document.getElementById('sidebar')?.classList.remove('is-open', 'open');
      document.getElementById('sidebarBackdrop')?.classList.add('hidden');
    });

    // Template cards in Promotional Studio
    document.querySelectorAll('.template-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.template-card').forEach(c => c.classList.remove('is-selected'));
        card.classList.add('is-selected');
      });
    });

    // Enter key on voice text input
    const vInput = document.getElementById('voiceTextInput');
    if (vInput) {
      vInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && vInput.value.trim()) {
          this.voice.processText(vInput.value.trim());
          vInput.value = '';
        }
      });
    }

    // Product search filter
    const pSearch = document.getElementById('productSearch');
    if (pSearch) {
      pSearch.addEventListener('input', () => {
        const q = pSearch.value.toLowerCase();
        this.productMgr.render(this.products.filter(p =>
          p.name.toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q)
        ));
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new VAANIApp();
  window.app.init();
});
