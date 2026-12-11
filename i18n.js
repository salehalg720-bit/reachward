// Tiny bilingual helper (Arabic default). Elements with data-i18n="key" get text from DICT.
const DICT = {
  ar: {
    tagline: "نمو حقيقي لحسابك — إعلانات رسمية وأتمتة ذكية",
    hero_p: "نشغّل حملاتك على الإعلانات الرسمية لإنستقرام وفيسبوك ونأتمت ردودك ونشرك. جمهور حقيقي، تقارير من تحليلات المنصة نفسها، وبدون أي متابعين وهميين.",
    b1: "جمهور حقيقي فقط", b2: "تقارير يومية", b3: "دفع واضح", b4: "متابعة طلبك لحظة بلحظة",
    tab_all: "الكل", tab_ads: "نمو عبر الإعلانات", tab_automation: "الأتمتة",
    days: "يوم", fee: "رسوم الخدمة", budget: "ميزانية إعلانية تُصرف كاملة على حملتك", order: "اطلب الآن",
    how1t: "١. اختر الباقة", how1: "وادخل رابط حسابك وأهدافك.",
    how2t: "٢. ادفع بأمان", how2: "تحويل بنكي داخل السعودية، وPayPal للعالم قريباً.",
    how3t: "٣. نجهّز ونطلق", how3: "فريقنا يتواصل معك خلال 24 ساعة.",
    how4t: "٤. تابع النتائج", how4: "لوحة أداء يومية برابط خاص فيك.",
    f_name: "الاسم", f_email: "البريد الإلكتروني", f_phone: "الجوال (اختياري)", f_country: "دولتك (رمز من حرفين)",
    f_platform: "المنصة", f_url: "رابط حسابك", f_url_hint: "لازم يكون حسابك أنت، مثل instagram.com/yourname",
    f_countries: "الدول المستهدفة (اختياري)", f_countries_hint: "رموز من حرفين مفصولة بفاصلة، مثل US, GB, AE",
    f_brief: "وش هدفك؟ ومين جمهورك؟", f_terms: "قرأت وأوافق على <a href=\"terms.html\" target=\"_blank\">الشروط وسياسة الاسترجاع والخصوصية</a>. ما نضمن عدد متابعين محدد، ونضمن صرف الميزانية كاملة على إعلانات رسمية مع تقرير شفاف، والميزانية غير المصروفة تُسترجع.",
    pay: "ادفع", cancel: "إلغاء", total: "الإجمالي",
    pay_method: "طريقة الدفع", pm_paypal: "PayPal أو بطاقة", pm_paypal_hint: "من أي دولة، بالدولار",
    pm_bank_transfer: "تحويل بنكي", pm_bank_transfer_hint: "داخل السعودية، بالريال", pm_moyasar: "مدى / بطاقة", pm_moyasar_hint: "بالريال",
    bank_title: "بيانات التحويل", bank_amount: "المبلغ", bank_ref: "اكتب رقم الطلب في ملاحظة التحويل", bank_name: "اسم المستفيد", bank_bank: "البنك",
    bank_report: "حوّلت؟ اكتب اسم المحوِّل أو رقم العملية", bank_send: "أرسل", bank_reported: "استلمنا بيانات تحويلك، وبنأكد وصوله خلال يوم عمل.",
    paypal_cancel: "تم إلغاء الدفع. تقدر ترجع وتطلب من جديد.",
    soon: "الدفع بيفتح قريباً. سجّل اهتمامك وبنتواصل معك.",
    contact: "للتواصل:",
    footer: "جميع الحملات تُنفّذ عبر أدوات الإعلان الرسمية للمنصات وبما يتوافق مع سياساتها.",
    // order page
    your_order: "طلبك", loading: "جاري التحميل…", not_found: "ما لقينا الطلب، تأكد من الرابط.",
    timeline: "سجل الطلب", performance: "أداء الحملة", no_metrics: "الأرقام تظهر هنا أول ما تنطلق الحملة.",
    k_reach: "الوصول", k_impr: "مرات الظهور", k_clicks: "النقرات", k_spend: "المصروف", k_eng: "التفاعل", k_ctr: "نسبة النقر",
    check_payment: "تحقق من الدفع", account: "الحساب", package: "الباقة", save_link: "احفظ هذا الرابط — هو مفتاح متابعة طلبك.",
  },
  en: {
    tagline: "Real growth for your account — official ads and smart automation",
    hero_p: "We run your campaigns on Instagram & Facebook's official ads and automate your replies and posting. Real audiences, reports from the platform's own analytics, never fake followers.",
    b1: "Real people only", b2: "Daily reports", b3: "Clear payment", b4: "Live order tracking",
    tab_all: "All", tab_ads: "Growth via ads", tab_automation: "Automation",
    days: "days", fee: "Service fee", budget: "ad budget, spent in full on your campaign", order: "Order now",
    how1t: "1. Pick a package", how1: "Add your account link and goals.",
    how2t: "2. Pay securely", how2: "Bank transfer in Saudi Arabia; PayPal worldwide coming soon.",
    how3t: "3. We set up & launch", how3: "Our team contacts you within 24h.",
    how4t: "4. Track results", how4: "A daily KPI dashboard on your private link.",
    f_name: "Name", f_email: "Email", f_phone: "Phone (optional)", f_country: "Your country (2-letter code)",
    f_platform: "Platform", f_url: "Your account link", f_url_hint: "Must be your own account, e.g. instagram.com/yourname",
    f_countries: "Target countries (optional)", f_countries_hint: "2-letter codes separated by commas, e.g. US, GB, AE",
    f_brief: "What's your goal? Who is your audience?", f_terms: "I have read and agree to the <a href=\"terms.html#en\" target=\"_blank\">Terms, Refund &amp; Privacy Policy</a>. No specific follower count is guaranteed; the full budget is spent on official ads with transparent reporting, and unspent budget is refunded.",
    pay: "Pay", cancel: "Cancel", total: "Total",
    pay_method: "Payment method", pm_paypal: "PayPal or card", pm_paypal_hint: "any country, in USD",
    pm_bank_transfer: "Bank transfer", pm_bank_transfer_hint: "inside Saudi Arabia, in SAR", pm_moyasar: "mada / card", pm_moyasar_hint: "in SAR",
    bank_title: "Transfer details", bank_amount: "Amount", bank_ref: "Put your order number in the transfer note", bank_name: "Beneficiary", bank_bank: "Bank",
    bank_report: "Transferred? Enter the sender name or transaction number", bank_send: "Send", bank_reported: "We received your transfer details and will confirm within 1 business day.",
    paypal_cancel: "Payment was cancelled. You can come back and order again.",
    soon: "Checkout opens soon. Leave your details and we'll reach out.",
    contact: "Contact:",
    footer: "All campaigns run through the platforms' official advertising tools, in line with their policies.",
    your_order: "Your order", loading: "Loading…", not_found: "Order not found — please check your link.",
    timeline: "Order timeline", performance: "Campaign performance", no_metrics: "Numbers appear here as soon as your campaign is live.",
    k_reach: "Reach", k_impr: "Impressions", k_clicks: "Clicks", k_spend: "Spend", k_eng: "Engagements", k_ctr: "CTR",
    check_payment: "Check payment", account: "Account", package: "Package", save_link: "Save this link — it's the key to tracking your order.",
  },
};
let LANG = (() => { try { return localStorage.getItem("lang") || "ar"; } catch { return "ar"; } })();
function t(k) { return (DICT[LANG] && DICT[LANG][k]) || DICT.ar[k] || k; }
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { if (el.dataset.i18n === "f_terms") el.innerHTML = t("f_terms"); else el.textContent = t(el.dataset.i18n); }); // f_terms is a static trusted string with a link
  const b = document.getElementById("langBtn");
  if (b) b.textContent = LANG === "ar" ? "English" : "العربية";
}
function toggleLang(after) {
  LANG = LANG === "ar" ? "en" : "ar";
  try { localStorage.setItem("lang", LANG); } catch { /* storage unavailable */ }
  applyLang();
  if (after) after();
}
function money(minor, cur) {
  const v = (minor || 0) / 100;
  return new Intl.NumberFormat(LANG === "ar" ? "ar-SA" : "en-US", { style: "currency", currency: cur || "SAR", maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);
}
function nfmt(n) { return new Intl.NumberFormat(LANG === "ar" ? "ar-SA" : "en-US").format(n || 0); }
