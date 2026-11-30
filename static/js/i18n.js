/**
 * VAANI – i18n Internationalization System
 * Supports: English (en), Tamil (ta), Hindi (hi), Kannada (kn), Malayalam (ml), Telugu (te)
 */

const TRANSLATIONS = {

  // ─── ENGLISH ───────────────────────────────────────────────────────────────
  en: {
    // Navigation
    nav_dashboard: "Dashboard",
    nav_products: "Products",
    nav_orders: "Orders",
    nav_voice: "Voice",
    nav_more: "More",
    nav_inventory: "Inventory",
    nav_promotions: "Promotions",
    nav_insights: "Insights",
    nav_settings: "Settings",
    nav_storefront: "My Store",
    nav_discovery: "Discover",

    // Welcome screen
    welcome_headline: "Your Business Deserves a Voice",
    welcome_subheading: "VAANI is your AI business partner. Speak naturally in your language, and VAANI manages your business.",
    welcome_cta_primary: "Start My Business Journey",
    welcome_cta_secondary: "Explore VAANI",

    // Onboarding
    onboard_step1_title: "Namaste! I'm VAANI",
    onboard_step1_desc: "Your AI business companion. I'm here to help grow your business.",
    onboard_step2_title: "What's your name?",
    onboard_step2_placeholder: "Enter your name",
    onboard_step3_title: "What kind of business do you run?",
    onboard_step4_title: "Which language do you prefer?",
    onboard_step5_title: "How do you want to manage your business?",
    onboard_step5_voice: "Voice (I'll speak to VAANI)",
    onboard_step5_text: "Text (I'll type to VAANI)",
    onboard_step6_title: "Welcome to your business journey!",

    // Business types
    biz_food: "Homemade Food & Snacks",
    biz_bakery: "Home Bakery",
    biz_boutique: "Boutique & Tailoring",
    biz_crafts: "Handmade Crafts & Jewellery",
    biz_other: "Other Women-Led Business",

    // Dashboard
    dash_greeting_morning: "Good morning",
    dash_greeting_afternoon: "Good afternoon",
    dash_greeting_evening: "Good evening",
    dash_tagline: "Let's grow your business today",
    dash_mic_prompt: "Just tell me what you want to do",
    dash_total_products: "Total Products",
    dash_stock: "Available Stock",
    dash_active_orders: "Active Orders",
    dash_completed: "Completed",
    dash_revenue: "Revenue",
    dash_enquiries: "Enquiries",

    // Quick actions
    qa_add_product: "Add Product",
    qa_promotion: "Create Promotion",
    qa_orders: "View Orders",
    qa_inventory: "Check Inventory",
    qa_voice: "Talk to VAANI",
    qa_share: "Share My Store",

    // Voice assistant
    voice_listening: "Listening...",
    voice_processing: "Understanding your request...",
    voice_tap_to_speak: "Tap to speak",
    voice_or_type: "Or type your instruction",
    voice_understood: "Here's what I understood",
    voice_confirm: "Confirm & Execute",
    voice_edit: "Edit Details",
    voice_cancel: "Cancel",
    voice_demo_prompt: "Try saying: 'I have 30 boxes of murukku at ₹150 each'",

    // Products
    prod_add: "Add Product",
    prod_name: "Product Name",
    prod_desc: "Description",
    prod_category: "Category",
    prod_price: "Selling Price (₹)",
    prod_min_price: "Minimum Price (₹)",
    prod_stock: "Available Stock",
    prod_image: "Product Image",
    prod_available: "Available for Sale",
    prod_save: "Save Product",
    prod_edit: "Edit",
    prod_delete: "Delete",

    // Orders
    order_new: "New",
    order_confirmed: "Confirmed",
    order_preparing: "Preparing",
    order_ready: "Ready",
    order_delivered: "Delivered",
    order_cancelled: "Cancelled",
    order_customer: "Customer",
    order_product: "Product",
    order_quantity: "Quantity",
    order_amount: "Amount",
    order_status: "Status",
    order_date: "Date",
    order_payment: "Payment",
    order_paid: "Paid",
    order_pending_pay: "Pending",

    // Inventory
    inv_title: "Inventory",
    inv_low_stock: "Low Stock Alert",
    inv_out_of_stock: "Out of Stock",
    inv_adjust: "Adjust Stock",

    // Promotions
    promo_title: "Promotional Studio",
    promo_select_product: "Select Product",
    promo_select_template: "Choose Template",
    promo_language: "Poster Language",
    promo_generate: "Generate Poster",
    promo_download: "Download Poster",
    promo_share: "Share Poster",
    promo_whatsapp: "Share on WhatsApp",

    // Insights
    insights_title: "Business Insights",
    insights_sales: "Total Sales",
    insights_orders: "Total Orders",
    insights_best_seller: "Best Seller",
    insights_growth: "Growth",

    // Settings
    settings_title: "Settings",
    settings_profile: "My Profile",
    settings_business: "Business Details",
    settings_language: "Preferred Language",
    settings_voice: "Voice Settings",
    settings_notifications: "Notifications",
    settings_privacy: "Privacy",
    settings_character: "My Character",

    // Common
    btn_save: "Save",
    btn_cancel: "Cancel",
    btn_confirm: "Confirm",
    btn_edit: "Edit",
    btn_delete: "Delete",
    btn_share: "Share",
    btn_download: "Download",
    btn_back: "Back",
    btn_next: "Next",
    btn_done: "Done",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong",

    // Storefront
    store_title: "Welcome to our store",
    store_browse: "Browse Products",
    store_order: "Place Order",
    store_ask: "Ask about this product",
    store_qty: "Quantity",
    store_your_name: "Your Name",
    store_your_phone: "Your Phone",
    store_place_order: "Place Order",
    store_order_confirmed: "Order Confirmed!",
    store_buyer_greeting: "Hi! I'm VAANI, your shopping assistant. How can I help?",

    // Negotiation messages
    neg_too_low: "I'm sorry, the minimum price is ₹{min}. I can offer it for ₹{min}.",
    neg_accepted: "Great! I can offer this at ₹{price}.",
    neg_check_stock: "We have {qty} units available.",

    // Activity feed
    activity_new_order: "New order from {customer}",
    activity_product_added: "Product '{name}' added",
    activity_low_stock: "Low stock alert for {product}",
    activity_order_delivered: "Order delivered to {customer}",
  },

  // ─── TAMIL ─────────────────────────────────────────────────────────────────
  ta: {
    // Navigation
    nav_dashboard: "டாஷ்போர்டு",
    nav_products: "பொருட்கள்",
    nav_orders: "ஆர்டர்கள்",
    nav_voice: "குரல்",
    nav_more: "மேலும்",
    nav_inventory: "சரக்கு",
    nav_promotions: "விளம்பரங்கள்",
    nav_insights: "நுண்ணறிவு",
    nav_settings: "அமைப்புகள்",
    nav_storefront: "என் கடை",
    nav_discovery: "கண்டுபிடி",

    // Welcome screen
    welcome_headline: "உங்கள் வணிகத்திற்கு ஒரு குரல் வேண்டும்",
    welcome_subheading: "VAANI உங்கள் AI வணிக கூட்டாளி. உங்கள் மொழியில் இயற்கையாகப் பேசுங்கள், VAANI உங்கள் வணிகத்தை நிர்வகிக்கும்.",
    welcome_cta_primary: "என் வணிக பயணத்தைத் தொடங்கு",
    welcome_cta_secondary: "VAANI-ஐ ஆராயுங்கள்",

    // Onboarding
    onboard_step1_title: "நமஸ்தே! நான் VAANI",
    onboard_step1_desc: "உங்கள் AI வணிக துணைவர். உங்கள் வணிகம் வளர உதவ இங்கே இருக்கிறேன்.",
    onboard_step2_title: "உங்கள் பெயர் என்ன?",
    onboard_step2_placeholder: "உங்கள் பெயரை உள்ளிடுங்கள்",
    onboard_step3_title: "நீங்கள் என்ன வகையான வணிகம் நடத்துகிறீர்கள்?",
    onboard_step4_title: "நீங்கள் எந்த மொழியை விரும்புகிறீர்கள்?",
    onboard_step5_title: "உங்கள் வணிகத்தை எவ்வாறு நிர்வகிக்க விரும்புகிறீர்கள்?",
    onboard_step5_voice: "குரல் (நான் VAANI-யிடம் பேசுவேன்)",
    onboard_step5_text: "உரை (நான் VAANI-யிடம் தட்டச்சு செய்வேன்)",
    onboard_step6_title: "உங்கள் வணிக பயணத்திற்கு வரவேற்கிறோம்!",

    // Business types
    biz_food: "வீட்டில் தயாரித்த உணவு & தின்பண்டங்கள்",
    biz_bakery: "வீட்டு பேக்கரி",
    biz_boutique: "பூட்டிக் & தையல்",
    biz_crafts: "கைவினை & நகைகள்",
    biz_other: "பிற பெண்கள் நடத்தும் வணிகம்",

    // Dashboard
    dash_greeting_morning: "காலை வணக்கம்",
    dash_greeting_afternoon: "மதிய வணக்கம்",
    dash_greeting_evening: "மாலை வணக்கம்",
    dash_tagline: "இன்று உங்கள் வணிகத்தை வளர்ப்போம்",
    dash_mic_prompt: "நீங்கள் என்ன செய்ய விரும்புகிறீர்கள் என்று சொல்லுங்கள்",
    dash_total_products: "மொத்த பொருட்கள்",
    dash_stock: "கிடைக்கும் சரக்கு",
    dash_active_orders: "செயலில் உள்ள ஆர்டர்கள்",
    dash_completed: "முடிந்தது",
    dash_revenue: "வருவாய்",
    dash_enquiries: "விசாரணைகள்",

    // Quick actions
    qa_add_product: "பொருள் சேர்க்கவும்",
    qa_promotion: "விளம்பரம் உருவாக்கவும்",
    qa_orders: "ஆர்டர்களை பாருங்கள்",
    qa_inventory: "சரக்கை சரிபாருங்கள்",
    qa_voice: "VAANI-யிடம் பேசுங்கள்",
    qa_share: "என் கடையை பகிருங்கள்",

    // Voice assistant
    voice_listening: "கேட்கிறேன்...",
    voice_processing: "உங்கள் கோரிக்கையை புரிந்துகொள்கிறேன்...",
    voice_tap_to_speak: "பேச தட்டவும்",
    voice_or_type: "அல்லது உங்கள் அறிவுறுத்தலை தட்டச்சு செய்யுங்கள்",
    voice_understood: "நான் புரிந்துகொண்டது இதோ",
    voice_confirm: "உறுதிப்படுத்து & செயல்படுத்து",
    voice_edit: "விவரங்களை திருத்தவும்",
    voice_cancel: "ரத்து செய்யவும்",
    voice_demo_prompt: "சொல்லி பாருங்கள்: 'என்னிடம் 30 பாக்ஸ் முறுக்கு இருக்கிறது, ஒவ்வொன்றும் ₹150'",

    // Products
    prod_add: "பொருள் சேர்க்கவும்",
    prod_name: "பொருளின் பெயர்",
    prod_desc: "விளக்கம்",
    prod_category: "வகை",
    prod_price: "விற்பனை விலை (₹)",
    prod_min_price: "குறைந்தபட்ச விலை (₹)",
    prod_stock: "கிடைக்கும் சரக்கு",
    prod_image: "பொருளின் படம்",
    prod_available: "விற்பனைக்கு கிடைக்கும்",
    prod_save: "பொருளை சேமிக்கவும்",
    prod_edit: "திருத்தவும்",
    prod_delete: "நீக்கவும்",

    // Orders
    order_new: "புதியது",
    order_confirmed: "உறுதிப்படுத்தப்பட்டது",
    order_preparing: "தயாரிக்கிறோம்",
    order_ready: "தயார்",
    order_delivered: "வழங்கப்பட்டது",
    order_cancelled: "ரத்து செய்யப்பட்டது",
    order_customer: "வாடிக்கையாளர்",
    order_product: "பொருள்",
    order_quantity: "அளவு",
    order_amount: "தொகை",
    order_status: "நிலை",
    order_date: "தேதி",
    order_payment: "கட்டணம்",
    order_paid: "செலுத்தப்பட்டது",
    order_pending_pay: "நிலுவையில் உள்ளது",

    // Inventory
    inv_title: "சரக்கு",
    inv_low_stock: "குறைந்த சரக்கு எச்சரிக்கை",
    inv_out_of_stock: "சரக்கு இல்லை",
    inv_adjust: "சரக்கை சரிசெய்யவும்",

    // Promotions
    promo_title: "விளம்பர ஸ்டூடியோ",
    promo_select_product: "பொருளை தேர்ந்தெடுக்கவும்",
    promo_select_template: "வார்ப்புருவை தேர்ந்தெடுக்கவும்",
    promo_language: "போஸ்டர் மொழி",
    promo_generate: "போஸ்டர் உருவாக்கவும்",
    promo_download: "போஸ்டரை பதிவிறக்கவும்",
    promo_share: "போஸ்டரை பகிரவும்",
    promo_whatsapp: "WhatsApp-ல் பகிரவும்",

    // Insights
    insights_title: "வணிக நுண்ணறிவு",
    insights_sales: "மொத்த விற்பனை",
    insights_orders: "மொத்த ஆர்டர்கள்",
    insights_best_seller: "அதிகம் விற்பனையானது",
    insights_growth: "வளர்ச்சி",

    // Settings
    settings_title: "அமைப்புகள்",
    settings_profile: "என் சுயவிவரம்",
    settings_business: "வணிக விவரங்கள்",
    settings_language: "விரும்பிய மொழி",
    settings_voice: "குரல் அமைப்புகள்",
    settings_notifications: "அறிவிப்புகள்",
    settings_privacy: "தனியுரிமை",
    settings_character: "என் குணாதிசயம்",

    // Common
    btn_save: "சேமிக்கவும்",
    btn_cancel: "ரத்து செய்யவும்",
    btn_confirm: "உறுதிப்படுத்தவும்",
    btn_edit: "திருத்தவும்",
    btn_delete: "நீக்கவும்",
    btn_share: "பகிரவும்",
    btn_download: "பதிவிறக்கவும்",
    btn_back: "பின்னால்",
    btn_next: "அடுத்து",
    btn_done: "முடிந்தது",
    loading: "ஏற்றுகிறது...",
    success: "வெற்றி!",
    error: "ஏதோ தவறாகிவிட்டது",

    // Storefront
    store_title: "எங்கள் கடைக்கு வரவேற்கிறோம்",
    store_browse: "பொருட்களை பாருங்கள்",
    store_order: "ஆர்டர் செய்யுங்கள்",
    store_ask: "இந்த பொருளைப் பற்றி கேளுங்கள்",
    store_qty: "அளவு",
    store_your_name: "உங்கள் பெயர்",
    store_your_phone: "உங்கள் தொலைபேசி",
    store_place_order: "ஆர்டர் வையுங்கள்",
    store_order_confirmed: "ஆர்டர் உறுதிப்படுத்தப்பட்டது!",
    store_buyer_greeting: "வணக்கம்! நான் VAANI, உங்கள் ஷாப்பிங் உதவியாளர். எவ்வாறு உதவட்டும்?",

    // Negotiation messages
    neg_too_low: "மன்னிக்கவும், குறைந்தபட்ச விலை ₹{min}. நான் அதை ₹{min}-க்கு வழங்க முடியும்.",
    neg_accepted: "சிறப்பு! நான் இதை ₹{price}-க்கு வழங்குகிறேன்.",
    neg_check_stock: "எங்களிடம் {qty} யூனிட் உள்ளது.",

    // Activity feed
    activity_new_order: "{customer}-இடமிருந்து புதிய ஆர்டர்",
    activity_product_added: "பொருள் '{name}' சேர்க்கப்பட்டது",
    activity_low_stock: "{product}-க்கு குறைந்த சரக்கு எச்சரிக்கை",
    activity_order_delivered: "{customer}-க்கு ஆர்டர் வழங்கப்பட்டது",
  },

  // ─── HINDI ─────────────────────────────────────────────────────────────────
  hi: {
    // Navigation
    nav_dashboard: "डैशबोर्ड",
    nav_products: "उत्पाद",
    nav_orders: "ऑर्डर",
    nav_voice: "आवाज़",
    nav_more: "और",
    nav_inventory: "इन्वेंटरी",
    nav_promotions: "प्रमोशन",
    nav_insights: "जानकारी",
    nav_settings: "सेटिंग्स",
    nav_storefront: "मेरी दुकान",
    nav_discovery: "खोजें",

    // Welcome screen
    welcome_headline: "आपके व्यवसाय को एक आवाज़ चाहिए",
    welcome_subheading: "VAANI आपकी AI व्यवसाय साझेदार है। अपनी भाषा में स्वाभाविक रूप से बोलें, और VAANI आपका व्यवसाय संभालेगी।",
    welcome_cta_primary: "मेरी व्यवसाय यात्रा शुरू करें",
    welcome_cta_secondary: "VAANI को जानें",

    // Onboarding
    onboard_step1_title: "नमस्ते! मैं VAANI हूँ",
    onboard_step1_desc: "आपकी AI व्यवसाय साथी। आपके व्यवसाय को बढ़ाने में मदद करने के लिए यहाँ हूँ।",
    onboard_step2_title: "आपका नाम क्या है?",
    onboard_step2_placeholder: "अपना नाम दर्ज करें",
    onboard_step3_title: "आप किस तरह का व्यवसाय करती हैं?",
    onboard_step4_title: "आप कौन सी भाषा पसंद करती हैं?",
    onboard_step5_title: "आप अपना व्यवसाय कैसे प्रबंधित करना चाहती हैं?",
    onboard_step5_voice: "आवाज़ (मैं VAANI से बात करूँगी)",
    onboard_step5_text: "टेक्स्ट (मैं VAANI को टाइप करूँगी)",
    onboard_step6_title: "आपकी व्यवसाय यात्रा में आपका स्वागत है!",

    // Business types
    biz_food: "घर का बना खाना और नाश्ता",
    biz_bakery: "होम बेकरी",
    biz_boutique: "बुटीक और दर्जी",
    biz_crafts: "हस्तशिल्प और आभूषण",
    biz_other: "अन्य महिला-नेतृत्व व्यवसाय",

    // Dashboard
    dash_greeting_morning: "सुप्रभात",
    dash_greeting_afternoon: "नमस्कार",
    dash_greeting_evening: "शुभ संध्या",
    dash_tagline: "आज अपना व्यवसाय बढ़ाएँ",
    dash_mic_prompt: "बस मुझे बताएं आप क्या करना चाहती हैं",
    dash_total_products: "कुल उत्पाद",
    dash_stock: "उपलब्ध स्टॉक",
    dash_active_orders: "सक्रिय ऑर्डर",
    dash_completed: "पूरा हुआ",
    dash_revenue: "राजस्व",
    dash_enquiries: "पूछताछ",

    // Quick actions
    qa_add_product: "उत्पाद जोड़ें",
    qa_promotion: "प्रमोशन बनाएँ",
    qa_orders: "ऑर्डर देखें",
    qa_inventory: "इन्वेंटरी जाँचें",
    qa_voice: "VAANI से बात करें",
    qa_share: "मेरी दुकान शेयर करें",

    // Voice assistant
    voice_listening: "सुन रही हूँ...",
    voice_processing: "आपकी बात समझ रही हूँ...",
    voice_tap_to_speak: "बोलने के लिए टैप करें",
    voice_or_type: "या अपना निर्देश टाइप करें",
    voice_understood: "मैंने यह समझा",
    voice_confirm: "पुष्टि करें और चलाएँ",
    voice_edit: "विवरण संपादित करें",
    voice_cancel: "रद्द करें",
    voice_demo_prompt: "कहकर देखें: 'मेरे पास 30 डिब्बे मुरुक्कु हैं, ₹150 प्रत्येक'",

    // Products
    prod_add: "उत्पाद जोड़ें",
    prod_name: "उत्पाद का नाम",
    prod_desc: "विवरण",
    prod_category: "श्रेणी",
    prod_price: "बिक्री मूल्य (₹)",
    prod_min_price: "न्यूनतम मूल्य (₹)",
    prod_stock: "उपलब्ध स्टॉक",
    prod_image: "उत्पाद की छवि",
    prod_available: "बिक्री के लिए उपलब्ध",
    prod_save: "उत्पाद सहेजें",
    prod_edit: "संपादित करें",
    prod_delete: "हटाएँ",

    // Orders
    order_new: "नया",
    order_confirmed: "पुष्टि हुई",
    order_preparing: "तैयार हो रहा है",
    order_ready: "तैयार",
    order_delivered: "पहुँचाया गया",
    order_cancelled: "रद्द हुआ",
    order_customer: "ग्राहक",
    order_product: "उत्पाद",
    order_quantity: "मात्रा",
    order_amount: "राशि",
    order_status: "स्थिति",
    order_date: "तारीख",
    order_payment: "भुगतान",
    order_paid: "भुगतान हो गया",
    order_pending_pay: "लंबित",

    // Inventory
    inv_title: "इन्वेंटरी",
    inv_low_stock: "कम स्टॉक अलर्ट",
    inv_out_of_stock: "स्टॉक खत्म",
    inv_adjust: "स्टॉक समायोजित करें",

    // Promotions
    promo_title: "प्रमोशनल स्टूडियो",
    promo_select_product: "उत्पाद चुनें",
    promo_select_template: "टेम्पलेट चुनें",
    promo_language: "पोस्टर भाषा",
    promo_generate: "पोस्टर बनाएँ",
    promo_download: "पोस्टर डाउनलोड करें",
    promo_share: "पोस्टर शेयर करें",
    promo_whatsapp: "WhatsApp पर शेयर करें",

    // Insights
    insights_title: "व्यवसाय की जानकारी",
    insights_sales: "कुल बिक्री",
    insights_orders: "कुल ऑर्डर",
    insights_best_seller: "सबसे अधिक बिकने वाला",
    insights_growth: "वृद्धि",

    // Settings
    settings_title: "सेटिंग्स",
    settings_profile: "मेरी प्रोफ़ाइल",
    settings_business: "व्यवसाय विवरण",
    settings_language: "पसंदीदा भाषा",
    settings_voice: "आवाज़ सेटिंग्स",
    settings_notifications: "सूचनाएँ",
    settings_privacy: "गोपनीयता",
    settings_character: "मेरा चरित्र",

    // Common
    btn_save: "सहेजें",
    btn_cancel: "रद्द करें",
    btn_confirm: "पुष्टि करें",
    btn_edit: "संपादित करें",
    btn_delete: "हटाएँ",
    btn_share: "शेयर करें",
    btn_download: "डाउनलोड करें",
    btn_back: "पीछे",
    btn_next: "आगे",
    btn_done: "हो गया",
    loading: "लोड हो रहा है...",
    success: "सफलता!",
    error: "कुछ गलत हो गया",

    // Storefront
    store_title: "हमारी दुकान में आपका स्वागत है",
    store_browse: "उत्पाद देखें",
    store_order: "ऑर्डर दें",
    store_ask: "इस उत्पाद के बारे में पूछें",
    store_qty: "मात्रा",
    store_your_name: "आपका नाम",
    store_your_phone: "आपका फ़ोन",
    store_place_order: "ऑर्डर करें",
    store_order_confirmed: "ऑर्डर पक्का हो गया!",
    store_buyer_greeting: "नमस्ते! मैं VAANI हूँ, आपकी शॉपिंग सहायक। मैं कैसे मदद कर सकती हूँ?",

    // Negotiation messages
    neg_too_low: "माफ़ करें, न्यूनतम मूल्य ₹{min} है। मैं इसे ₹{min} में दे सकती हूँ।",
    neg_accepted: "बढ़िया! मैं यह ₹{price} में दे सकती हूँ।",
    neg_check_stock: "हमारे पास {qty} यूनिट उपलब्ध है।",

    // Activity feed
    activity_new_order: "{customer} से नया ऑर्डर",
    activity_product_added: "उत्पाद '{name}' जोड़ा गया",
    activity_low_stock: "{product} के लिए कम स्टॉक अलर्ट",
    activity_order_delivered: "{customer} को ऑर्डर पहुँचाया गया",
  },

  // ─── KANNADA ───────────────────────────────────────────────────────────────
  kn: {
    // Navigation
    nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    nav_products: "ಉತ್ಪನ್ನಗಳು",
    nav_orders: "ಆರ್ಡರ್‌ಗಳು",
    nav_voice: "ಧ್ವನಿ",
    nav_more: "ಇನ್ನಷ್ಟು",
    nav_inventory: "ದಾಸ್ತಾನು",
    nav_promotions: "ಪ್ರಚಾರಗಳು",
    nav_insights: "ಒಳನೋಟಗಳು",
    nav_settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    nav_storefront: "ನನ್ನ ಅಂಗಡಿ",
    nav_discovery: "ಅನ್ವೇಷಿಸಿ",

    // Welcome screen
    welcome_headline: "ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕೆ ಒಂದು ಧ್ವನಿ ಬೇಕು",
    welcome_subheading: "VAANI ನಿಮ್ಮ AI ವ್ಯವಹಾರ ಪಾಲುದಾರ. ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸ್ವಾಭಾವಿಕವಾಗಿ ಮಾತನಾಡಿ, ಮತ್ತು VAANI ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ನಿರ್ವಹಿಸುತ್ತಾಳೆ.",
    welcome_cta_primary: "ನನ್ನ ವ್ಯವಹಾರ ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸಿ",
    welcome_cta_secondary: "VAANI ಅನ್ನು ಅನ್ವೇಷಿಸಿ",

    // Onboarding
    onboard_step1_title: "ನಮಸ್ತೆ! ನಾನು VAANI",
    onboard_step1_desc: "ನಿಮ್ಮ AI ವ್ಯವಹಾರ ಸಹಚರ. ನಿಮ್ಮ ವ್ಯವಹಾರ ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ.",
    onboard_step2_title: "ನಿಮ್ಮ ಹೆಸರೇನು?",
    onboard_step2_placeholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    onboard_step3_title: "ನೀವು ಯಾವ ರೀತಿಯ ವ್ಯವಹಾರ ನಡೆಸುತ್ತೀರಿ?",
    onboard_step4_title: "ನೀವು ಯಾವ ಭಾಷೆಯನ್ನು ಬಯಸುತ್ತೀರಿ?",
    onboard_step5_title: "ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲು ಬಯಸುತ್ತೀರಿ?",
    onboard_step5_voice: "ಧ್ವನಿ (ನಾನು VAANI ಜೊತೆ ಮಾತನಾಡುತ್ತೇನೆ)",
    onboard_step5_text: "ಪಠ್ಯ (ನಾನು VAANI ಗೆ ಟೈಪ್ ಮಾಡುತ್ತೇನೆ)",
    onboard_step6_title: "ನಿಮ್ಮ ವ್ಯವಹಾರ ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಾಗತ!",

    // Business types
    biz_food: "ಮನೆಯಲ್ಲಿ ತಯಾರಿಸಿದ ಆಹಾರ ಮತ್ತು ತಿಂಡಿಗಳು",
    biz_bakery: "ಹೋಮ್ ಬೇಕರಿ",
    biz_boutique: "ಬೂಟಿಕ್ ಮತ್ತು ಹೊಲಿಗೆ",
    biz_crafts: "ಕೈಮಾಡಿದ ಕರಕುಶಲ ಮತ್ತು ಆಭರಣ",
    biz_other: "ಇತರ ಮಹಿಳಾ-ನೇತೃತ್ವದ ವ್ಯವಹಾರ",

    // Dashboard
    dash_greeting_morning: "ಶುಭ ಬೆಳಿಗ್ಗೆ",
    dash_greeting_afternoon: "ಶುಭ ಮಧ್ಯಾಹ್ನ",
    dash_greeting_evening: "ಶುಭ ಸಂಜೆ",
    dash_tagline: "ಇಂದು ನಿಮ್ಮ ವ್ಯವಹಾರ ಬೆಳೆಸೋಣ",
    dash_mic_prompt: "ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ ಎಂದು ಹೇಳಿ",
    dash_total_products: "ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು",
    dash_stock: "ಲಭ್ಯ ಸ್ಟಾಕ್",
    dash_active_orders: "ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳು",
    dash_completed: "ಪೂರ್ಣಗೊಂಡಿತು",
    dash_revenue: "ಆದಾಯ",
    dash_enquiries: "ವಿಚಾರಣೆಗಳು",

    // Quick actions
    qa_add_product: "ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
    qa_promotion: "ಪ್ರಚಾರ ರಚಿಸಿ",
    qa_orders: "ಆರ್ಡರ್‌ಗಳು ನೋಡಿ",
    qa_inventory: "ದಾಸ್ತಾನು ಪರಿಶೀಲಿಸಿ",
    qa_voice: "VAANI ಜೊತೆ ಮಾತನಾಡಿ",
    qa_share: "ನನ್ನ ಅಂಗಡಿ ಹಂಚಿಕೊಳ್ಳಿ",

    // Voice assistant
    voice_listening: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
    voice_processing: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...",
    voice_tap_to_speak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    voice_or_type: "ಅಥವಾ ನಿಮ್ಮ ಸೂಚನೆ ಟೈಪ್ ಮಾಡಿ",
    voice_understood: "ನಾನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದು ಇಲ್ಲಿದೆ",
    voice_confirm: "ದೃಢಪಡಿಸಿ ಮತ್ತು ಕಾರ್ಯಗತಗೊಳಿಸಿ",
    voice_edit: "ವಿವರಗಳನ್ನು ಸಂಪಾದಿಸಿ",
    voice_cancel: "ರದ್ದುಮಾಡಿ",
    voice_demo_prompt: "ಹೇಳಿ ನೋಡಿ: 'ನನ್ನ ಬಳಿ 30 ಪೆಟ್ಟಿಗೆ ಮುರುಕ್ಕು ಇದೆ, ₹150 ತಲಾ'",

    // Products
    prod_add: "ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
    prod_name: "ಉತ್ಪನ್ನದ ಹೆಸರು",
    prod_desc: "ವಿವರಣೆ",
    prod_category: "ವರ್ಗ",
    prod_price: "ಮಾರಾಟ ಬೆಲೆ (₹)",
    prod_min_price: "ಕನಿಷ್ಠ ಬೆಲೆ (₹)",
    prod_stock: "ಲಭ್ಯ ಸ್ಟಾಕ್",
    prod_image: "ಉತ್ಪನ್ನದ ಚಿತ್ರ",
    prod_available: "ಮಾರಾಟಕ್ಕೆ ಲಭ್ಯ",
    prod_save: "ಉತ್ಪನ್ನ ಉಳಿಸಿ",
    prod_edit: "ಸಂಪಾದಿಸಿ",
    prod_delete: "ಅಳಿಸಿ",

    // Orders
    order_new: "ಹೊಸದು",
    order_confirmed: "ದೃಢಪಡಿಸಲಾಗಿದೆ",
    order_preparing: "ತಯಾರಿಸಲಾಗುತ್ತಿದೆ",
    order_ready: "ಸಿದ್ಧ",
    order_delivered: "ತಲುಪಿಸಲಾಗಿದೆ",
    order_cancelled: "ರದ್ದಾಗಿದೆ",
    order_customer: "ಗ್ರಾಹಕ",
    order_product: "ಉತ್ಪನ್ನ",
    order_quantity: "ಪ್ರಮಾಣ",
    order_amount: "ಮೊತ್ತ",
    order_status: "ಸ್ಥಿತಿ",
    order_date: "ದಿನಾಂಕ",
    order_payment: "ಪಾವತಿ",
    order_paid: "ಪಾವತಿಯಾಗಿದೆ",
    order_pending_pay: "ಬಾಕಿ ಇದೆ",

    // Inventory
    inv_title: "ದಾಸ್ತಾನು",
    inv_low_stock: "ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆ",
    inv_out_of_stock: "ಸ್ಟಾಕ್ ಇಲ್ಲ",
    inv_adjust: "ಸ್ಟಾಕ್ ಹೊಂದಿಸಿ",

    // Promotions
    promo_title: "ಪ್ರಚಾರ ಸ್ಟುಡಿಯೋ",
    promo_select_product: "ಉತ್ಪನ್ನ ಆಯ್ಕೆಮಾಡಿ",
    promo_select_template: "ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆಮಾಡಿ",
    promo_language: "ಪೋಸ್ಟರ್ ಭಾಷೆ",
    promo_generate: "ಪೋಸ್ಟರ್ ರಚಿಸಿ",
    promo_download: "ಪೋಸ್ಟರ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    promo_share: "ಪೋಸ್ಟರ್ ಹಂಚಿಕೊಳ್ಳಿ",
    promo_whatsapp: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",

    // Insights
    insights_title: "ವ್ಯವಹಾರ ಒಳನೋಟಗಳು",
    insights_sales: "ಒಟ್ಟು ಮಾರಾಟ",
    insights_orders: "ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು",
    insights_best_seller: "ಅತ್ಯಧಿಕ ಮಾರಾಟ",
    insights_growth: "ಬೆಳವಣಿಗೆ",

    // Settings
    settings_title: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    settings_profile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
    settings_business: "ವ್ಯವಹಾರ ವಿವರಗಳು",
    settings_language: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    settings_voice: "ಧ್ವನಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    settings_notifications: "ಅಧಿಸೂಚನೆಗಳು",
    settings_privacy: "ಗೌಪ್ಯತೆ",
    settings_character: "ನನ್ನ ವ್ಯಕ್ತಿತ್ವ",

    // Common
    btn_save: "ಉಳಿಸಿ",
    btn_cancel: "ರದ್ದುಮಾಡಿ",
    btn_confirm: "ದೃಢಪಡಿಸಿ",
    btn_edit: "ಸಂಪಾದಿಸಿ",
    btn_delete: "ಅಳಿಸಿ",
    btn_share: "ಹಂಚಿಕೊಳ್ಳಿ",
    btn_download: "ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    btn_back: "ಹಿಂದೆ",
    btn_next: "ಮುಂದೆ",
    btn_done: "ಮುಗಿಯಿತು",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    success: "ಯಶಸ್ಸು!",
    error: "ಏನೋ ತಪ್ಪಾಗಿದೆ",

    // Storefront
    store_title: "ನಮ್ಮ ಅಂಗಡಿಗೆ ಸ್ವಾಗತ",
    store_browse: "ಉತ್ಪನ್ನಗಳು ನೋಡಿ",
    store_order: "ಆರ್ಡರ್ ಮಾಡಿ",
    store_ask: "ಈ ಉತ್ಪನ್ನದ ಬಗ್ಗೆ ಕೇಳಿ",
    store_qty: "ಪ್ರಮಾಣ",
    store_your_name: "ನಿಮ್ಮ ಹೆಸರು",
    store_your_phone: "ನಿಮ್ಮ ಫೋನ್",
    store_place_order: "ಆರ್ಡರ್ ಮಾಡಿ",
    store_order_confirmed: "ಆರ್ಡರ್ ದೃಢಪಡಿಸಲಾಗಿದೆ!",
    store_buyer_greeting: "ನಮಸ್ತೆ! ನಾನು VAANI, ನಿಮ್ಮ ಶಾಪಿಂಗ್ ಸಹಾಯಕ. ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",

    // Negotiation messages
    neg_too_low: "ಕ್ಷಮಿಸಿ, ಕನಿಷ್ಠ ಬೆಲೆ ₹{min}. ನಾನು ಅದನ್ನು ₹{min} ಗೆ ನೀಡಬಹುದು.",
    neg_accepted: "ಒಳ್ಳೆಯದು! ನಾನು ಇದನ್ನು ₹{price} ಗೆ ನೀಡುತ್ತೇನೆ.",
    neg_check_stock: "ನಮ್ಮ ಬಳಿ {qty} ಘಟಕಗಳಿವೆ.",

    // Activity feed
    activity_new_order: "{customer} ಇಂದ ಹೊಸ ಆರ್ಡರ್",
    activity_product_added: "ಉತ್ಪನ್ನ '{name}' ಸೇರಿಸಲಾಗಿದೆ",
    activity_low_stock: "{product} ಗೆ ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆ",
    activity_order_delivered: "{customer} ಗೆ ಆರ್ಡರ್ ತಲುಪಿಸಲಾಗಿದೆ",
  },

  // ─── MALAYALAM ─────────────────────────────────────────────────────────────
  ml: {
    // Navigation
    nav_dashboard: "ഡാഷ്‌ബോർഡ്",
    nav_products: "ഉൽപ്പന്നങ്ങൾ",
    nav_orders: "ഓർഡറുകൾ",
    nav_voice: "ശബ്ദം",
    nav_more: "കൂടുതൽ",
    nav_inventory: "ഇൻവെന്ററി",
    nav_promotions: "പ്രൊമോഷനുകൾ",
    nav_insights: "ഉൾക്കാഴ്ചകൾ",
    nav_settings: "ക്രമീകരണങ്ങൾ",
    nav_storefront: "എന്റെ കട",
    nav_discovery: "കണ്ടെത്തുക",

    // Welcome screen
    welcome_headline: "നിങ്ങളുടെ ബിസിനസ്സിന് ഒരു ശബ്ദം അർഹിക്കുന്നു",
    welcome_subheading: "VAANI നിങ്ങളുടെ AI ബിസിനസ് പങ്കാളിയാണ്. നിങ്ങളുടെ ഭാഷയിൽ സ്വാഭാവികമായി സംസാരിക്കൂ, VAANI നിങ്ങളുടെ ബിസിനസ് നിർവഹിക്കും.",
    welcome_cta_primary: "എന്റെ ബിസിനസ് യാത്ര ആരംഭിക്കുക",
    welcome_cta_secondary: "VAANI പര്യവേക്ഷണം ചെയ്യുക",

    // Onboarding
    onboard_step1_title: "നമസ്തേ! ഞാൻ VAANI ആണ്",
    onboard_step1_desc: "നിങ്ങളുടെ AI ബിസിനസ് സഖാവ്. നിങ്ങളുടെ ബിസിനസ് വളർത്താൻ സഹായിക്കാൻ ഇവിടെ ഉണ്ട്.",
    onboard_step2_title: "നിങ്ങളുടെ പേരെന്താണ്?",
    onboard_step2_placeholder: "നിങ്ങളുടെ പേര് നൽകുക",
    onboard_step3_title: "നിങ്ങൾ എന്ത് തരം ബിസിനസ് നടത്തുന്നു?",
    onboard_step4_title: "നിങ്ങൾ ഏത് ഭാഷ ഇഷ്ടപ്പെടുന്നു?",
    onboard_step5_title: "നിങ്ങൾ ബിസിനസ് എങ്ങനെ നിർവഹിക്കാൻ ആഗ്രഹിക്കുന്നു?",
    onboard_step5_voice: "ശബ്ദം (ഞാൻ VAANI-യോട് സംസാരിക്കും)",
    onboard_step5_text: "ടെക്സ്റ്റ് (ഞാൻ VAANI-ക്ക് ടൈപ്പ് ചെയ്യും)",
    onboard_step6_title: "നിങ്ങളുടെ ബിസിനസ് യാത്രയിലേക്ക് സ്വാഗതം!",

    // Business types
    biz_food: "വീട്ടിൽ ഉണ്ടാക്കിയ ഭക്ഷണം & പലഹാരങ്ങൾ",
    biz_bakery: "ഹോം ബേക്കറി",
    biz_boutique: "ബൂട്ടിക്ക് & തയ്യൽ",
    biz_crafts: "കൈത്തൊഴിൽ & ആഭരണങ്ങൾ",
    biz_other: "മറ്റ് സ്ത്രീ-നേതൃത്വ ബിസിനസ്",

    // Dashboard
    dash_greeting_morning: "സുപ്രഭാതം",
    dash_greeting_afternoon: "ഉച്ചനമസ്ക്കാരം",
    dash_greeting_evening: "സന്ധ്യ നമസ്ക്കാരം",
    dash_tagline: "ഇന്ന് നിങ്ങളുടെ ബിസിനസ് വളർത്താം",
    dash_mic_prompt: "നിങ്ങൾ എന്ത് ചെയ്യാൻ ആഗ്രഹിക്കുന്നു എന്ന് പറയൂ",
    dash_total_products: "ആകെ ഉൽപ്പന്നങ്ങൾ",
    dash_stock: "ലഭ്യമായ സ്റ്റോക്ക്",
    dash_active_orders: "സജീവ ഓർഡറുകൾ",
    dash_completed: "പൂർത്തിയായി",
    dash_revenue: "വരുമാനം",
    dash_enquiries: "അന്വേഷണങ്ങൾ",

    // Quick actions
    qa_add_product: "ഉൽപ്പന്നം ചേർക്കുക",
    qa_promotion: "പ്രൊമോഷൻ ഉണ്ടാക്കുക",
    qa_orders: "ഓർഡറുകൾ കാണുക",
    qa_inventory: "ഇൻവെന്ററി പരിശോധിക്കുക",
    qa_voice: "VAANI-യോട് സംസാരിക്കുക",
    qa_share: "എന്റെ കട പങ്കിടുക",

    // Voice assistant
    voice_listening: "ശ്രദ്ധിക്കുന്നു...",
    voice_processing: "നിങ്ങളുടെ അഭ്യർഥന മനസ്സിലാക്കുന്നു...",
    voice_tap_to_speak: "സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക",
    voice_or_type: "അല്ലെങ്കിൽ നിർദ്ദേശം ടൈപ്പ് ചെയ്യുക",
    voice_understood: "ഞാൻ മനസ്സിലാക്കിയത്",
    voice_confirm: "സ്ഥിരീകരിക്കുക & നടപ്പിലാക്കുക",
    voice_edit: "വിവരങ്ങൾ തിരുത്തുക",
    voice_cancel: "റദ്ദാക്കുക",
    voice_demo_prompt: "പറഞ്ഞ് നോക്കൂ: 'എനിക്ക് 30 പെട്ടി മുറുക്ക് ഉണ്ട്, ₹150 ഓരോന്നിനും'",

    // Products
    prod_add: "ഉൽപ്പന്നം ചേർക്കുക",
    prod_name: "ഉൽപ്പന്നത്തിന്റെ പേര്",
    prod_desc: "വിവരണം",
    prod_category: "വിഭാഗം",
    prod_price: "വിൽപ്പന വില (₹)",
    prod_min_price: "കുറഞ്ഞ വില (₹)",
    prod_stock: "ലഭ്യമായ സ്റ്റോക്ക്",
    prod_image: "ഉൽപ്പന്നത്തിന്റെ ചിത്രം",
    prod_available: "വിൽപ്പനക്ക് ലഭ്യം",
    prod_save: "ഉൽപ്പന്നം സേവ് ചെയ്യുക",
    prod_edit: "തിരുത്തുക",
    prod_delete: "ഇല്ലാതാക്കുക",

    // Orders
    order_new: "പുതിയത്",
    order_confirmed: "സ്ഥിരീകരിച്ചു",
    order_preparing: "തയ്യാറാക്കുന്നു",
    order_ready: "തയ്യാർ",
    order_delivered: "ഡെലിവറി ചെയ്തു",
    order_cancelled: "റദ്ദാക്കി",
    order_customer: "ഉപഭോക്താവ്",
    order_product: "ഉൽപ്പന്നം",
    order_quantity: "അളവ്",
    order_amount: "തുക",
    order_status: "നില",
    order_date: "തീയതി",
    order_payment: "പേയ്‌മെന്റ്",
    order_paid: "പണം നൽകി",
    order_pending_pay: "ബാക്കി",

    // Inventory
    inv_title: "ഇൻവെന്ററി",
    inv_low_stock: "കുറഞ്ഞ സ്റ്റോക്ക് മുന്നറിയിപ്പ്",
    inv_out_of_stock: "സ്റ്റോക്ക് ഇല്ല",
    inv_adjust: "സ്റ്റോക്ക് ക്രമീകരിക്കുക",

    // Promotions
    promo_title: "പ്രൊമോഷണൽ സ്റ്റുഡിയോ",
    promo_select_product: "ഉൽപ്പന്നം തിരഞ്ഞെടുക്കുക",
    promo_select_template: "ടെംപ്ലേറ്റ് തിരഞ്ഞെടുക്കുക",
    promo_language: "പോസ്റ്റർ ഭാഷ",
    promo_generate: "പോസ്റ്റർ ഉണ്ടാക്കുക",
    promo_download: "പോസ്റ്റർ ഡൗൺലോഡ് ചെയ്യുക",
    promo_share: "പോസ്റ്റർ പങ്കിടുക",
    promo_whatsapp: "WhatsApp-ൽ പങ്കിടുക",

    // Insights
    insights_title: "ബിസിനസ് ഉൾക്കാഴ്ചകൾ",
    insights_sales: "ആകെ വിൽപ്പന",
    insights_orders: "ആകെ ഓർഡറുകൾ",
    insights_best_seller: "ഏറ്റവും കൂടുതൽ വിറ്റ",
    insights_growth: "വളർച്ച",

    // Settings
    settings_title: "ക്രമീകരണങ്ങൾ",
    settings_profile: "എന്റെ പ്രൊഫൈൽ",
    settings_business: "ബിസിനസ് വിവരങ്ങൾ",
    settings_language: "ഇഷ്ടഭാഷ",
    settings_voice: "ശബ്ദ ക്രമീകരണങ്ങൾ",
    settings_notifications: "അറിയിപ്പുകൾ",
    settings_privacy: "സ്വകാര്യത",
    settings_character: "എന്റെ സ്വഭാവം",

    // Common
    btn_save: "സേവ് ചെയ്യുക",
    btn_cancel: "റദ്ദാക്കുക",
    btn_confirm: "സ്ഥിരീകരിക്കുക",
    btn_edit: "തിരുത്തുക",
    btn_delete: "ഇല്ലാതാക്കുക",
    btn_share: "പങ്കിടുക",
    btn_download: "ഡൗൺലോഡ്",
    btn_back: "തിരിച്ച്",
    btn_next: "അടുത്തത്",
    btn_done: "കഴിഞ്ഞു",
    loading: "ലോഡ് ചെയ്യുന്നു...",
    success: "വിജയം!",
    error: "എന്തോ തെറ്റ് സംഭവിച്ചു",

    // Storefront
    store_title: "ഞങ്ങളുടെ കടയിലേക്ക് സ്വാഗതം",
    store_browse: "ഉൽപ്പന്നങ്ങൾ കാണുക",
    store_order: "ഓർഡർ ചെയ്യുക",
    store_ask: "ഈ ഉൽപ്പന്നത്തെക്കുറിച്ച് ചോദിക്കുക",
    store_qty: "അളവ്",
    store_your_name: "നിങ്ങളുടെ പേര്",
    store_your_phone: "നിങ്ങളുടെ ഫോൺ",
    store_place_order: "ഓർഡർ ചെയ്യുക",
    store_order_confirmed: "ഓർഡർ സ്ഥിരീകരിച്ചു!",
    store_buyer_greeting: "നമസ്തേ! ഞാൻ VAANI, നിങ്ങളുടെ ഷോപ്പിംഗ് സഹായി. എങ്ങനെ സഹായിക്കാം?",

    // Negotiation messages
    neg_too_low: "ക്ഷമിക്കണം, കുറഞ്ഞ വില ₹{min} ആണ്. ഞാൻ ₹{min}-ന് നൽകാം.",
    neg_accepted: "നല്ലത്! ഞാൻ ഇത് ₹{price}-ന് നൽകുന്നു.",
    neg_check_stock: "ഞങ്ങളുടെ പക്കൽ {qty} യൂണിറ്റ് ലഭ്യമാണ്.",

    // Activity feed
    activity_new_order: "{customer}-ൽ നിന്ന് പുതിയ ഓർഡർ",
    activity_product_added: "ഉൽപ്പന്നം '{name}' ചേർത്തു",
    activity_low_stock: "{product}-ന് കുറഞ്ഞ സ്റ്റോക്ക് മുന്നറിയിപ്പ്",
    activity_order_delivered: "{customer}-ന് ഓർഡർ ഡെലിവറി ചെയ്തു",
  },

  // ─── TELUGU ────────────────────────────────────────────────────────────────
  te: {
    // Navigation
    nav_dashboard: "డాష్‌బోర్డ్",
    nav_products: "ఉత్పత్తులు",
    nav_orders: "ఆర్డర్లు",
    nav_voice: "వాయిస్",
    nav_more: "మరిన్ని",
    nav_inventory: "జాబితా",
    nav_promotions: "ప్రమోషన్లు",
    nav_insights: "అంతర్దృష్టులు",
    nav_settings: "సెట్టింగ్లు",
    nav_storefront: "నా దుకాణం",
    nav_discovery: "కనుగొనండి",

    // Welcome screen
    welcome_headline: "మీ వ్యాపారానికి ఒక గొంతు అర్హత ఉంది",
    welcome_subheading: "VAANI మీ AI వ్యాపార భాగస్వామి. మీ భాషలో సహజంగా మాట్లాడండి, VAANI మీ వ్యాపారాన్ని నిర్వహిస్తుంది.",
    welcome_cta_primary: "నా వ్యాపార ప్రయాణం ప్రారంభించండి",
    welcome_cta_secondary: "VAANI అన్వేషించండి",

    // Onboarding
    onboard_step1_title: "నమస్తే! నేను VAANI",
    onboard_step1_desc: "మీ AI వ్యాపార తోడు. మీ వ్యాపారాన్ని పెంచడంలో సహాయపడటానికి ఇక్కడ ఉన్నాను.",
    onboard_step2_title: "మీ పేరు ఏమిటి?",
    onboard_step2_placeholder: "మీ పేరు నమోదు చేయండి",
    onboard_step3_title: "మీరు ఏ రకమైన వ్యాపారం నడుపుతున్నారు?",
    onboard_step4_title: "మీరు ఏ భాషను ఇష్టపడతారు?",
    onboard_step5_title: "మీరు వ్యాపారాన్ని ఎలా నిర్వహించాలని అనుకుంటున్నారు?",
    onboard_step5_voice: "వాయిస్ (నేను VAANI తో మాట్లాడతాను)",
    onboard_step5_text: "టెక్స్ట్ (నేను VAANI కి టైప్ చేస్తాను)",
    onboard_step6_title: "మీ వ్యాపార ప్రయాణానికి స్వాగతం!",

    // Business types
    biz_food: "ఇంట్లో తయారు చేసిన ఆహారం & స్నాక్స్",
    biz_bakery: "హోమ్ బేకరీ",
    biz_boutique: "బుటిక్ & టైలరింగ్",
    biz_crafts: "హస్తకళలు & ఆభరణాలు",
    biz_other: "ఇతర మహిళా-నేతృత్వ వ్యాపారం",

    // Dashboard
    dash_greeting_morning: "శుభోదయం",
    dash_greeting_afternoon: "శుభ మధ్యాహ్నం",
    dash_greeting_evening: "శుభ సాయంత్రం",
    dash_tagline: "ఈరోజు మీ వ్యాపారాన్ని పెంచుదాం",
    dash_mic_prompt: "మీరు ఏమి చేయాలనుకుంటున్నారో చెప్పండి",
    dash_total_products: "మొత్తం ఉత్పత్తులు",
    dash_stock: "అందుబాటులో ఉన్న స్టాక్",
    dash_active_orders: "యాక్టివ్ ఆర్డర్లు",
    dash_completed: "పూర్తయింది",
    dash_revenue: "ఆదాయం",
    dash_enquiries: "విచారణలు",

    // Quick actions
    qa_add_product: "ఉత్పత్తి జోడించండి",
    qa_promotion: "ప్రమోషన్ సృష్టించండి",
    qa_orders: "ఆర్డర్లు చూడండి",
    qa_inventory: "జాబితా తనిఖీ చేయండి",
    qa_voice: "VAANI తో మాట్లాడండి",
    qa_share: "నా దుకాణం పంచుకోండి",

    // Voice assistant
    voice_listening: "వినడం...",
    voice_processing: "మీ అభ్యర్థనను అర్థం చేసుకుంటున్నాను...",
    voice_tap_to_speak: "మాట్లాడటానికి నొక్కండి",
    voice_or_type: "లేదా మీ సూచన టైప్ చేయండి",
    voice_understood: "నేను అర్థం చేసుకున్నది ఇక్కడ ఉంది",
    voice_confirm: "నిర్ధారించండి & అమలు చేయండి",
    voice_edit: "వివరాలు సవరించండి",
    voice_cancel: "రద్దు చేయండి",
    voice_demo_prompt: "చెప్పి చూడండి: 'నా దగ్గర 30 పెట్టెలు మురుక్కు ఉన్నాయి, ₹150 చొప్పున'",

    // Products
    prod_add: "ఉత్పత్తి జోడించండి",
    prod_name: "ఉత్పత్తి పేరు",
    prod_desc: "వివరణ",
    prod_category: "వర్గం",
    prod_price: "విక్రయ ధర (₹)",
    prod_min_price: "కనీస ధర (₹)",
    prod_stock: "అందుబాటులో ఉన్న స్టాక్",
    prod_image: "ఉత్పత్తి చిత్రం",
    prod_available: "అమ్మకానికి అందుబాటులో ఉంది",
    prod_save: "ఉత్పత్తి సేవ్ చేయండి",
    prod_edit: "సవరించండి",
    prod_delete: "తొలగించండి",

    // Orders
    order_new: "కొత్తది",
    order_confirmed: "నిర్ధారించబడింది",
    order_preparing: "తయారవుతోంది",
    order_ready: "సిద్ధంగా ఉంది",
    order_delivered: "డెలివరీ అయింది",
    order_cancelled: "రద్దు అయింది",
    order_customer: "కస్టమర్",
    order_product: "ఉత్పత్తి",
    order_quantity: "పరిమాణం",
    order_amount: "మొత్తం",
    order_status: "స్థితి",
    order_date: "తేదీ",
    order_payment: "చెల్లింపు",
    order_paid: "చెల్లించారు",
    order_pending_pay: "పెండింగ్",

    // Inventory
    inv_title: "జాబితా",
    inv_low_stock: "తక్కువ స్టాక్ హెచ్చరిక",
    inv_out_of_stock: "స్టాక్ లేదు",
    inv_adjust: "స్టాక్ సర్దుబాటు చేయండి",

    // Promotions
    promo_title: "ప్రమోషనల్ స్టూడియో",
    promo_select_product: "ఉత్పత్తి ఎంచుకోండి",
    promo_select_template: "టెంప్లేట్ ఎంచుకోండి",
    promo_language: "పోస్టర్ భాష",
    promo_generate: "పోస్టర్ తయారు చేయండి",
    promo_download: "పోస్టర్ డౌన్‌లోడ్ చేయండి",
    promo_share: "పోస్టర్ పంచుకోండి",
    promo_whatsapp: "WhatsApp లో పంచుకోండి",

    // Insights
    insights_title: "వ్యాపార అంతర్దృష్టులు",
    insights_sales: "మొత్తం అమ్మకాలు",
    insights_orders: "మొత్తం ఆర్డర్లు",
    insights_best_seller: "అత్యధికంగా అమ్ముడైనది",
    insights_growth: "వృద్ధి",

    // Settings
    settings_title: "సెట్టింగ్లు",
    settings_profile: "నా ప్రొఫైల్",
    settings_business: "వ్యాపార వివరాలు",
    settings_language: "ఇష్టమైన భాష",
    settings_voice: "వాయిస్ సెట్టింగ్లు",
    settings_notifications: "నోటిఫికేషన్లు",
    settings_privacy: "గోప్యత",
    settings_character: "నా వ్యక్తిత్వం",

    // Common
    btn_save: "సేవ్ చేయండి",
    btn_cancel: "రద్దు చేయండి",
    btn_confirm: "నిర్ధారించండి",
    btn_edit: "సవరించండి",
    btn_delete: "తొలగించండి",
    btn_share: "పంచుకోండి",
    btn_download: "డౌన్‌లోడ్",
    btn_back: "వెనుకకు",
    btn_next: "తర్వాత",
    btn_done: "పూర్తయింది",
    loading: "లోడ్ అవుతోంది...",
    success: "విజయం!",
    error: "ఏదో తప్పు జరిగింది",

    // Storefront
    store_title: "మా దుకాణానికి స్వాగతం",
    store_browse: "ఉత్పత్తులు చూడండి",
    store_order: "ఆర్డర్ చేయండి",
    store_ask: "ఈ ఉత్పత్తి గురించి అడగండి",
    store_qty: "పరిమాణం",
    store_your_name: "మీ పేరు",
    store_your_phone: "మీ ఫోన్",
    store_place_order: "ఆర్డర్ చేయండి",
    store_order_confirmed: "ఆర్డర్ నిర్ధారించబడింది!",
    store_buyer_greeting: "నమస్తే! నేను VAANI, మీ షాపింగ్ సహాయకురాలు. ఎలా సహాయపడగలను?",

    // Negotiation messages
    neg_too_low: "క్షమించండి, కనీస ధర ₹{min}. నేను దాన్ని ₹{min} కు ఇవ్వగలను.",
    neg_accepted: "అద్భుతం! నేను దీన్ని ₹{price} కు ఇవ్వగలను.",
    neg_check_stock: "మా దగ్గర {qty} యూనిట్లు అందుబాటులో ఉన్నాయి.",

    // Activity feed
    activity_new_order: "{customer} నుండి కొత్త ఆర్డర్",
    activity_product_added: "ఉత్పత్తి '{name}' జోడించబడింది",
    activity_low_stock: "{product} కు తక్కువ స్టాక్ హెచ్చరిక",
    activity_order_delivered: "{customer} కు ఆర్డర్ డెలివరీ అయింది",
  },
};

// ─── LANGUAGE METADATA ───────────────────────────────────────────────────────
const LANGUAGE_METADATA = {
  en: { name: 'English',    nativeName: 'English',    rtl: false, flag: '🇬🇧' },
  ta: { name: 'Tamil',      nativeName: 'தமிழ்',      rtl: false, flag: '🇮🇳' },
  hi: { name: 'Hindi',      nativeName: 'हिंदी',      rtl: false, flag: '🇮🇳' },
  kn: { name: 'Kannada',    nativeName: 'ಕನ್ನಡ',      rtl: false, flag: '🇮🇳' },
  ml: { name: 'Malayalam',  nativeName: 'മലയാളം',     rtl: false, flag: '🇮🇳' },
  te: { name: 'Telugu',     nativeName: 'తెలుగు',     rtl: false, flag: '🇮🇳' },
};

// ─── I18n CLASS ──────────────────────────────────────────────────────────────
class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('vaani_lang') || 'en';
    this.translations = TRANSLATIONS;
    this._observers = [];
  }

  /**
   * Translate a key, with optional template param substitution.
   * Falls back: currentLang → 'en' → key itself.
   * @param {string} key
   * @param {Object} params  e.g. { min: 130, price: 150, qty: 10 }
   * @returns {string}
   */
  t(key, params = {}, fallback = null) {
    const underscoreKey = key.replace(/\./g, '_');
    let text =
      this.translations[this.currentLang]?.[key] ??
      this.translations[this.currentLang]?.[underscoreKey] ??
      this.translations.en?.[key] ??
      this.translations.en?.[underscoreKey] ??
      fallback ??
      this._domFallbacks?.[key] ??
      key;

    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    });
    return text;
  }

  /**
   * Change the active language and re-paint any [data-i18n] elements.
   * @param {string} lang  One of getSupportedLanguages()
   */
  setLanguage(lang) {
    if (!this.getSupportedLanguages().includes(lang)) {
      console.warn(`[VAANI i18n] Unsupported language: ${lang}. Falling back to 'en'.`);
      lang = 'en';
    }
    this.currentLang = lang;
    localStorage.setItem('vaani_lang', lang);

    // Update <html lang="…"> for accessibility
    document.documentElement.lang = lang;

    this.applyToDOM();
    this._notifyObservers(lang);
  }

  applyTranslations() {
    return this.applyToDOM();
  }

  /** Walk the DOM and stamp translations onto [data-i18n] elements. */
  applyToDOM() {
    if (!this._domFallbacks) this._domFallbacks = {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!this._domFallbacks[key] && el.textContent && el.textContent.trim() !== key) {
        this._domFallbacks[key] = el.textContent.trim();
      }
      const translated = this.t(key, {}, this._domFallbacks[key] || el.textContent);
      if (translated && translated !== key) {
        el.textContent = translated;
      } else if (this._domFallbacks[key]) {
        el.textContent = this._domFallbacks[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!this._domFallbacks[key] && el.placeholder && el.placeholder !== key) {
        this._domFallbacks[key] = el.placeholder;
      }
      const translated = this.t(key, {}, this._domFallbacks[key] || el.placeholder);
      if (translated && translated !== key) el.placeholder = translated;
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const translated = this.t(key, {}, el.title);
      if (translated && translated !== key) el.title = translated;
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria-label');
      const translated = this.t(key, {}, el.getAttribute('aria-label'));
      if (translated && translated !== key) el.setAttribute('aria-label', translated);
    });
  }

  /**
   * Register a callback fired whenever the language changes.
   * @param {function} fn  Called with (newLang)
   * @returns {function}  Unsubscribe function
   */
  onLanguageChange(fn) {
    this._observers.push(fn);
    return () => {
      this._observers = this._observers.filter(o => o !== fn);
    };
  }

  _notifyObservers(lang) {
    this._observers.forEach(fn => { try { fn(lang); } catch (e) { console.error(e); } });
  }

  /**
   * Human-readable display name for a language code.
   * @param {string} code
   * @param {'name'|'nativeName'} style
   * @returns {string}
   */
  getLanguageName(code, style = 'nativeName') {
    return LANGUAGE_METADATA[code]?.[style] ?? code;
  }

  /** @returns {string[]} */
  getSupportedLanguages() {
    return Object.keys(LANGUAGE_METADATA);
  }

  /**
   * Full metadata for a language code.
   * @param {string} code
   * @returns {{ name, nativeName, rtl, flag }}
   */
  getLanguageInfo(code) {
    return LANGUAGE_METADATA[code] ?? LANGUAGE_METADATA.en;
  }

  /** @returns {string} */
  get currentLanguage() {
    return this.currentLang;
  }

  /**
   * Format a currency value with the ₹ symbol and locale-aware digits.
   * @param {number} amount
   * @returns {string}
   */
  formatCurrency(amount) {
    return new Intl.NumberFormat(this._localeCode(), {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  /**
   * Format a date per the current locale.
   * @param {Date|string|number} date
   * @returns {string}
   */
  formatDate(date) {
    return new Intl.DateTimeFormat(this._localeCode(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date));
  }

  /** Map VAANI lang code → BCP-47 locale tag */
  _localeCode() {
    const map = { en: 'en-IN', ta: 'ta-IN', hi: 'hi-IN', kn: 'kn-IN', ml: 'ml-IN', te: 'te-IN' };
    return map[this.currentLang] ?? 'en-IN';
  }
}

// ─── SINGLETON EXPORT ─────────────────────────────────────────────────────────
window.i18n = new I18n();

// Auto-apply on first load (after DOM ready)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.i18n.applyToDOM());
} else {
  window.i18n.applyToDOM();
}


// Sync dot-notation Dashboard, Stat, Action & Nav translations across EN / TA / HI
Object.assign(TRANSLATIONS.en, {
  'dashboard.greeting_prefix': 'Good morning,',
  'dashboard.greeting_sub': 'What would you like to do today?',
  'dashboard.tap_speak': 'Tap to speak',
  'dashboard.stats_title': 'My Business Today',
  'dashboard.quick_actions': 'Quick Actions',
  'dashboard.activity': 'Recent Activity',
  'dashboard.see_all': 'See all',
  'stat.products': 'Total Products',
  'stat.low_stock': 'Low Stock',
  'stat.active_orders': 'Active Orders',
  'stat.completed': 'Completed',
  'stat.revenue': 'This Month',
  'stat.enquiries': 'Enquiries',
  'action.add_product': 'Add Product',
  'action.view_orders': 'View Orders',
  'action.make_poster': 'Make Poster',
  'action.update_stock': 'Update Stock',
  'action.share_biz': 'Share Business',
  'action.insights': 'Insights',
  'nav.voice': 'Voice Assistant',
  'nav.discovery': 'Discover',
});

Object.assign(TRANSLATIONS.ta, {
  'dashboard.greeting_prefix': 'காலை வணக்கம்,',
  'dashboard.greeting_sub': 'இன்று உங்கள் தொழிலில் என்ன செய்யலாம்?',
  'dashboard.tap_speak': 'பேச அழுத்தவும்',
  'dashboard.stats_title': 'இன்றைய வணிக நிலை',
  'dashboard.quick_actions': 'விரைவு செயல்கள்',
  'dashboard.activity': 'சமீபத்திய செயல்பாடுகள்',
  'dashboard.see_all': 'அனைத்தையும் பார்',
  'stat.products': 'மொத்த பொருட்கள்',
  'stat.low_stock': 'குறைந்த இருப்பு',
  'stat.active_orders': 'செயலில் உள்ள ஆர்டர்கள்',
  'stat.completed': 'முடிந்தவை',
  'stat.revenue': 'இந்த மாதம்',
  'stat.enquiries': 'விசாரணைகள்',
  'action.add_product': 'பொருள் சேர்',
  'action.view_orders': 'ஆர்டர்கள் பார்',
  'action.make_poster': 'போஸ்டர் செய்',
  'action.update_stock': 'இருப்பு புதுப்பி',
  'action.share_biz': 'கடையை பகிர்',
  'action.insights': 'வணிக அறிக்கை',
  'nav.voice': 'குரல் உதவியாளர்',
  'nav.discovery': 'கண்டறிக',
});

Object.assign(TRANSLATIONS.hi, {
  'dashboard.greeting_prefix': 'सुप्रभात,',
  'dashboard.greeting_sub': 'आज आप अपने व्यवसाय में क्या करना चाहेंगी?',
  'dashboard.tap_speak': 'बोलने के लिए दबाएं',
  'dashboard.stats_title': 'आज का व्यवसाय',
  'dashboard.quick_actions': 'त्वरित कार्य',
  'dashboard.activity': 'हाल की गतिविधि',
  'dashboard.see_all': 'सभी देखें',
  'stat.products': 'कुल उत्पाद',
  'stat.low_stock': 'कम स्टॉक',
  'stat.active_orders': 'सक्रिय ऑर्डर',
  'stat.completed': 'पूर्ण ऑर्डर',
  'stat.revenue': 'इस महीने',
  'stat.enquiries': 'पूछताछ',
  'action.add_product': 'उत्पाद जोड़ें',
  'action.view_orders': 'ऑर्डर देखें',
  'action.make_poster': 'पोस्टर बनाएं',
  'action.update_stock': 'स्टॉक अपडेट',
  'action.share_biz': 'स्टोर साझा करें',
  'action.insights': 'इनसाइट्स',
  'nav.voice': 'वॉइस असिस्टेंट',
  'nav.discovery': 'खोजें',
});

if (window.i18n && document.readyState !== 'loading') window.i18n.applyToDOM();
