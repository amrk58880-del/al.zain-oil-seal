/* =========================================================
   AL ZAIN - تبديل اللغة (عربي / English)
   بيترجم الموقع تلقائيًا من قاموس، من غير ما تعدّل الـ HTML.
   أي نص جديد مش موجود في القاموس (زي منتج جديد) بيترجم تلقائيًا
   بالذكاء الاصطناعي عن طريق /api/translate ويتخزّن في المتصفح.
   يتحمّل آخر ملف JS (بعد pwa.js).
   لإضافة/تصحيح ترجمة: عدّل القاموس DICT أو قائمة WORDS تحت.
========================================================= */
(function () {
  "use strict";

  const DICT = {
 "حلول موثوقة لقطع الغيار والمستلزمات الصناعية": "Reliable solutions for industrial spare parts and supplies",
 "جودة عالية ودقة في التصنيع": "High quality and manufacturing precision",
 "نوفر مختلف أنواع الأويل سيل والجوانات": "We supply all types of oil seals and gaskets",
 "مقاسات متنوعة حسب طلبك": "A variety of sizes to match your order",
 "تصنيع حسب المواصفات المطلوبة": "Made to your required specifications",
 "اطلب عرض سعر عبر واتساب": "Request a quote via WhatsApp",
 "الرئيسية": "Home",
 "المنتجات": "Products",
 "طلب عرض سعر": "Request a Quote",
 "عن الشركة": "About",
 "كلمة المدير": "Manager's Message",
 "تواصل معنا": "Contact Us",
 "السلة": "Cart",
 "🔐 لوحة التحكم": "🔐 Dashboard",
 "تصميم وتطوير:": "Design & development:",
 "AL ZAIN OIL SEAL - الرئيسية": "AL ZAIN OIL SEAL - Home",
 "فتح القائمة": "Open menu",
 "تصميم وتطوير: Amr Khaled - فتح صفحة فيسبوك": "Design & development: Amr Khaled - open Facebook page",
 "تصميم وتطوير: Amr Khaled": "Design & development: Amr Khaled",
 "Amr Khaled - فتح صفحة فيسبوك": "Amr Khaled - open Facebook page",
 "منتجات AL ZAIN OIL SEAL": "AL ZAIN OIL SEAL products",
 "AL ZAIN OIL SEAL | مستلزمات صناعية": "AL ZAIN OIL SEAL | Industrial Supplies",
 "حلول صناعية تثق بها": "Industrial solutions you can trust",
 "قوة الأداء تبدأ": "Performance starts",
 "من": "with",
 "القطعة الصحيحة": "the right part",
 "مستلزمات صناعية وقطع غيار تساعدك على استمرار العمل بكفاءة. تصفّح المنتجات أو اطلب عرض سعر يناسب احتياجاتك.": "Industrial supplies and spare parts that keep your operation running efficiently. Browse our products or request a quote that fits your needs.",
 "تصفّح المنتجات": "Browse products",
 "اطلب عرض سعر": "Request a quote",
 "←": "→",
 "اختيار المنتجات": "Choose products",
 "تأكيد الطلب": "Confirm order",
 "التواصل عبر واتساب": "Chat on WhatsApp",
 "أويل سيلات ورولمان بلي ومنتجات صناعية": "Oil seals, bearings and industrial products",
 "منتجات صناعية": "Industrial products",
 "خيارات المنتجات متنوعة": "A wide range of products",
 "طلب سهل وسريع": "Fast, easy ordering",
 "أرسل طلبك في خطوات بسيطة": "Send your order in a few simple steps",
 "تواصل مباشر": "Direct contact",
 "تأكيد الطلب عبر واتساب": "Order confirmation via WhatsApp",
 "أسعار تنافسية": "Competitive prices",
 "أفضل سعر لكل منتج": "The best price for every product",
 "جودة مضمونة": "Guaranteed quality",
 "جودة مضمونة 100%": "100% guaranteed quality",
 "منتجات أصلية ومضمونة": "Genuine, guaranteed products",
 "دعم فني متخصص": "Specialized technical support",
 "فريق جاهز لمساعدتك": "A team ready to help",
 "كتالوج المنتجات": "Product catalog",
 "اكتشف": "Discover",
 "منتجاتنا": "our products",
 "اختر المنتج وأضفه إلى السلة، أو اطلب عرض سعر للكمية والمقاس المطلوبين.": "Choose a product and add it to your cart, or request a quote for the quantity and size you need.",
 "ابحث بالاسم ...": "Search by name ...",
 "ابحث بالمقاس...": "Search by size...",
 "ابحث عن منتج": "Search for a product",
 "ابحث عن منتج بالمقاس": "Search for a product by size",
 "فلترة حسب التصنيف": "Filter by category",
 "كل التصنيفات": "All categories",
 "لا توجد منتجات في هذا التصنيف.": "No products in this category.",
 "لم نجد صنفًا بهذا الاسم في المنتجات أو الكتالوجات.": "We couldn't find an item with this name in the products or catalogs.",
 "لم نجد منتجات بهذا المقاس في القائمة، وده لا يعني إنه غير متوفر.": "No products with this size were found in the list, but that doesn't mean it's unavailable.",
 "اطلب عرض سعر بهذا المقاس ↗": "Request a quote for this size ↗",
 "طلب عرض سعر ↗": "Request a quote ↗",
 "الأكثر طلبًا": "Most requested",
 "الكل": "All",
 "أويل سيل": "Oil Seal",
 "أورينجات": "O-Rings",
 "اوربنجات": "O-Rings",
 "جوانات تصنيع": "Manufacturing Gaskets",
 "سيور": "Belts",
 "ميكانيكال سيل": "Mechanical Seal",
 "ميكانيكالات": "Mechanical Seals",
 "سيلات هيدروليك": "Hydraulic Seals",
 "موانع تسريب هيدروليك": "Hydraulic Seals",
 "خراطيم": "Hoses",
 "كبالنج": "Couplings",
 "ستائر هواء": "Air Curtains",
 "سيلات هواء": "Pneumatic Seals",
 "لواصق": "Adhesives",
 "مزيلات صدأ": "Rust Removers",
 "كاوتشات بستم هواء": "Air Piston Rubbers",
 "سلاسل نقل الحركة": "Power Transmission Chains",
 "تروس": "Gears",
 "سلاسل": "Chains",
 "مانع تسرب للاستخدامات الميكانيكية والصناعية.": "Seals for mechanical and industrial applications.",
 "أورينج مطاطي": "Rubber O-Ring",
 "حلقات إحكام بمقاسات متعددة.": "Sealing rings in multiple sizes.",
 "جوانات صناعية": "Industrial Gaskets",
 "جوانات لتطبيقات الإحكام الصناعية.": "Gaskets for industrial sealing applications.",
 "قطع إحكام ميكانيكية حسب المقاس والمواصفات.": "Mechanical sealing parts by size and specification.",
 "مكونات إحكام للأنظمة الهيدروليكية.": "Sealing components for hydraulic systems.",
 "خراطيم هيدروليك": "Hydraulic Hoses",
 "خراطيم للاستخدامات الصناعية والهيدروليكية.": "Hoses for industrial and hydraulic use.",
 "سيور صناعية": "Industrial Belts",
 "سيور نقل حركة لمجموعة متنوعة من التطبيقات.": "Power transmission belts for a wide range of applications.",
 "جزء ميكانيكي أساسي في نظام نقل الحركة.": "A key mechanical part in power transmission systems.",
 "أويل سيل سوستة حراري": "Heat-Resistant Spring Oil Seal",
 "أويل سيل بسوستة مقاوم للحرارة العالية.": "Spring-loaded oil seal resistant to high temperatures.",
 "ستائر هواء للأبواب والمداخل الصناعية والتجارية.": "Air curtains for industrial and commercial doors and entrances.",
 "سيلات للأسطوانات والأنظمة الهوائية.": "Seals for cylinders and pneumatic systems.",
 "لواصق لوكتايت": "Loctite Adhesives",
 "لواصق ومواد تثبيت وإحكام للاستخدامات الصناعية.": "Adhesives and retaining/sealing compounds for industrial use.",
 "ميكانيكال سيل حراري": "Heat-Resistant Mechanical Seal",
 "ميكانيكال سيل يتحمل درجات الحرارة العالية للمضخات والمعدات.": "Mechanical seal that withstands high temperatures, for pumps and equipment.",
 "ميكانيكالات سيل": "Mechanical Seals Range",
 "تشكيلة ميكانيكال سيل بأنواع ومقاسات متعددة.": "A range of mechanical seals in multiple types and sizes.",
 "سيلات فيتون أويل TC": "Viton TC Oil Seals",
 "أويل سيل فيتون TC مقاوم للحرارة والزيوت.": "Viton TC oil seal resistant to heat and oils.",
 "سيليكون حراري": "Heat-Resistant Silicone",
 "سيليكون RTV مقاوم للحرارة لتصنيع الجوانات والإحكام.": "Heat-resistant RTV silicone for making gaskets and sealing.",
 "أطقم أورينجات": "O-Ring Kits",
 "علب أورينجات مطاطية بمقاسات متنوعة.": "Rubber O-ring boxes in assorted sizes.",
 "بخاخات لإزالة الصدأ وتشحيم وحماية الأجزاء المعدنية.": "Sprays that remove rust and lubricate and protect metal parts.",
 "كاوتشة كوبلن رابر": "Rubber Coupling Insert",
 "كاوتشة كوبلن رابر لامتصاص الاهتزاز ونقل الحركة بين العمود والموتور.": "Rubber coupling insert that absorbs vibration and transmits motion between shaft and motor.",
 "كاوتشة كوبلن GR": "GR Coupling Rubber",
 "كاوتشة كوبلن GR (Coupling Rubber GR) بمقاسات متعددة.": "GR coupling rubber (Coupling Rubber GR) in multiple sizes.",
 "كاوتشة بستم هواء": "Air Piston Rubber",
 "كاوتشات بستم هواء للكومبروسر بمقاسات مختلفة.": "Air piston cups for compressors in different sizes.",
 "قفل جنزير": "Chain Connecting Link",
 "وصلات وأقفال جنزير معدنية صناعية.": "Industrial metal chain links and locks.",
 "تروس معدنية صناعية بأحجام وأسنان مختلفة.": "Industrial metal gears with different sizes and teeth.",
 "سلاسل معدنية صناعية لنقل الحركة.": "Industrial metal chains for power transmission.",
 "تروس مسننة لنقل الحركة والاستخدامات الصناعية.": "Toothed gears for power transmission and industrial uses.",
 "1/2 عقلة": "1/2 Offset Link",
 "نصف عقلة جنزير 1/2 Offset Link لتوصيل وضبط أطوال سلاسل نقل الحركة.": "Half chain link (1/2 Offset Link) for connecting and adjusting transmission chain lengths.",
 "احتياجات خاصة؟": "Special requirements?",
 "اطلب": "Request a",
 "عرض سعر": "quote",
 "مخصص لشركتك.": "tailored to your company.",
 "أرسل بيانات المنتج والمقاس والكمية، وسنجهّز لك رسالة طلب واضحة لإرسالها عبر واتساب.": "Send the product, size, and quantity, and we'll prepare a clear request message to send via WhatsApp.",
 "✓ طلب مقاسات غير موجودة بالكتالوج": "✓ Request sizes not in the catalog",
 "✓ الاستفسار عن الكميات الكبيرة": "✓ Ask about large quantities",
 "✓ طلب سعر قبل الشراء": "✓ Get a price before you buy",
 "بيانات طلب عرض السعر": "Quote request details",
 "✨ اكتب طلبك بحرية وسيملأ الذكاء الاصطناعي البيانات (اختياري)": "✨ Write your request freely and AI will fill in the details (optional)",
 "مثال: عايز 50 أويل سيل 25×40×7 وكمان أورينج للمضخة": "Example: I need 50 oil seals 25×40×7 and an O-ring for the pump",
 "✨ املأ البيانات تلقائيًا بالذكاء الاصطناعي": "✨ Auto-fill with AI",
 "الاسم أو اسم الشركة": "Your name or company name",
 "اكتب اسمك أو اسم الشركة": "Enter your name or company name",
 "رقم الهاتف": "Phone number",
 "المنتج المطلوب": "Requested product",
 "اسم المنتج أو رقمه": "Product name or number",
 "المقاس / المواصفات": "Size / specifications",
 "مثال: 25 × 40 × 7 مم": "Example: 25 × 40 × 7 mm",
 "الكمية": "Quantity",
 "طريقة الدفع المفضلة": "Preferred payment method",
 "لم أحدد بعد": "Not decided yet",
 "الدفع عند الاستلام": "Cash on delivery",
 "فودافون كاش": "Vodafone Cash",
 "إنستا باي": "InstaPay",
 "تحويل بنكي": "Bank transfer",
 "تفاصيل إضافية": "Additional details",
 "اكتب أي تفاصيل تساعدنا في تحديد المطلوب": "Write any details that help us identify what you need",
 "إرسال طلب عرض السعر عبر واتساب": "Send quote request via WhatsApp",
 "سيتم فتح واتساب برسالة جاهزة لمراجعتها وإرسالها.": "WhatsApp will open with a ready message to review and send.",
 "من نحن": "About us",
 "شريكك في": "Your partner in",
 "احتياجات الصناعة": "industrial needs",
 "نحن متخصصون في توريد مستلزمات المصانع وقطع الغيار الصناعية، وبنوفر مجموعة متنوعة من المنتجات، منها:": "We specialize in supplying factory supplies and industrial spare parts, offering a wide range of products, including:",
 "يسعدنا التعاون مع حضرتكم وتوفير احتياجات شركتكم من قطع الغيار الصناعية، مع الاهتمام بالجودة والسعر المناسب وسرعة توفير المطلوب.": "We'd be glad to work with you and supply your company's industrial spare parts, with attention to quality, fair prices, and fast delivery.",
 "شريككم في": "Your partner in",
 "استمرار العمل": "keeping work going",
 "منذ تأسيس AL ZAIN OIL SEAL وضعنا نصب أعيننا هدفًا واضحًا: أن نكون الشريك الذي يعتمد عليه كل مصنع في توفير قطع الغيار والمستلزمات الصناعية. نلتزم بتقديم منتجات عالية الجودة، وأسعار مناسبة، وسرعة في التوريد، لأننا ندرك أن توقف الماكينة يعني خسارة للوقت والمال. نشكر عملاءنا على ثقتهم، ونعدهم بأننا سنظل دائمًا عند حسن ظنهم.": "Since founding AL ZAIN OIL SEAL, we have set ourselves a clear goal: to be the partner every factory relies on for spare parts and industrial supplies. We are committed to high-quality products, fair prices, and fast supply, because we know that a machine standing still means lost time and money. We thank our customers for their trust, and we promise to always live up to it.",
 "م/ فريد أشرف": "Eng. Farid Ashraf",
 "المدير التنفيذي للشركه": "Chief Executive Officer",
 "م/ فريد أشرف - مدير الشركة": "Eng. Farid Ashraf - Company Manager",
 "هل تحتاج إلى مساعدة؟": "Need help?",
 "دعنا نساعدك في اختيار القطعة المناسبة.": "Let us help you choose the right part.",
 "البريد الإلكتروني": "Email",
 "واتساب": "WhatsApp",
 "راسلنا الآن": "Message us now",
 "فيسبوك": "Facebook",
 "تابعنا الآن": "Follow us",
 "اتصل بنا": "Call us",
 "اتصال": "Call",
 "AL ZAIN OIL SEAL. جميع الحقوق محفوظة.": "AL ZAIN OIL SEAL. All rights reserved.",
 "العودة للأعلى": "Back to top",
 "تواصل عبر واتساب": "Contact via WhatsApp",
 "سلة المشتريات": "Shopping cart",
 "إغلاق": "Close",
 "السلة فارغة": "Your cart is empty",
 "أضف بعض المنتجات لتظهر هنا.": "Add some products to see them here.",
 "الإجمالي التقريبي": "Estimated total",
 "الأسعار تجريبية ويجب تأكيدها مع الشركة.": "Prices are indicative and must be confirmed with the company.",
 "طريقة الدفع": "Payment method",
 "💵 الدفع عند الاستلام": "💵 Cash on delivery",
 "📱 فودافون كاش": "📱 Vodafone Cash",
 "⚡ إنستا باي": "⚡ InstaPay",
 "🏦 تحويل بنكي": "🏦 Bank transfer",
 "حوّل على رقم فودافون كاش: 01061983419 ثم أرسل صورة التحويل على واتساب.": "Transfer to Vodafone Cash number 01061983419, then send the transfer screenshot on WhatsApp.",
 "حوّل عبر إنستا باي على الرقم: 01061983419 ثم أرسل صورة التحويل على واتساب.": "Transfer via InstaPay to 01061983419, then send the transfer screenshot on WhatsApp.",
 "رقم الحساب البنكي: 1740001000020202 - بعد التحويل أرسل صورة الإيصال على واتساب.": "Bank account number: 1740001000020202 - after transferring, send the receipt on WhatsApp.",
 "إتمام الطلب عبر واتساب ←": "Checkout via WhatsApp →",
 "طلب عرض سعر للسلة": "Request a quote for the cart",
 "حذف": "Remove",
 "تشغيل الصوت": "Turn sound on",
 "كتم الصوت": "Mute",
 "السلة فارغة، أضف المنتجات أولًا": "Your cart is empty, add products first",
 "اكتب طلبك أولًا في المربع": "Write your request in the box first",
 "جارٍ التحليل...": "Analyzing...",
 "تم ملء البيانات، راجعها قبل الإرسال": "Data filled in, please review before sending",
 "تعذر الاتصال بالسيرفر. تأكد من اتصال الإنترنت.": "Couldn't reach the server. Check your internet connection.",
 "＋ أضف هذا المنتج للطلب": "＋ Add this product to the request",
 "يمكنك إضافة أكثر من منتج في طلب واحد، ولكل منتج مقاسه وكميته وملاحظاته.": "You can add more than one product to a single request, each with its own size, quantity, and notes.",
 "📷 صورة القطعة المطلوبة (اختياري)": "📷 Photo of the part (optional)",
 "ملاحظات (اختياري)": "Notes (optional)",
 "حذف المنتج": "Remove product",
 "＋ للطلب": "＋ Add to request",
 "اكتب اسم المنتج أولًا": "Enter the product name first",
 "أضف منتجًا واحدًا على الأقل": "Add at least one product",
 "اضغط «إرسال» داخل واتساب لإتمام الطلب، وسنرد عليك بالسعر والتوفر في أقرب وقت.": "Press “Send” inside WhatsApp to complete your request, and we'll reply with price and availability as soon as possible.",
 "📷 لا تنسَ إرفاق صورة القطعة في المحادثة.": "📷 Don't forget to attach the part photo in the chat.",
 "📷 أرسل الصورة عبر واتساب": "📷 Send the photo via WhatsApp",
 "لم نجد هذا المقاس بالضبط، وهذه أقرب المقاسات في الكتالوج:": "We couldn't find this exact size; here are the closest sizes in the catalog:",
 "مساعد الزين": "Al Zain Assistant",
 "يساعدك تختار الصنف وتجهّز طلبك": "Helps you pick the right item and prepare your request",
 "اكتب سؤالك أو المقاس...": "Type your question or size...",
 "رسالتك": "Your message",
 "إرسال": "Send",
 "المساعد الذكي": "Smart Assistant",
 "محتاج أويل سيل مقاس 30 × 45 × 8": "I need an oil seal sized 30 × 45 × 8",
 "إيه الفرق بين أنواع الميكانيكال سيل؟": "What's the difference between types of mechanical seals?",
 "محتاج بديل لأويل سيل 10×62×40": "I need a substitute for oil seal 10×62×40",
 "أنسب أويل سيل لمكان حرارته عالية؟": "What's the best oil seal for a high-temperature location?",
 "أهلًا بحضرتك في AL ZAIN 👋 اكتب المقاس أو اسأل عن أي صنف، وأنا أرشّحلك المناسب وأجهّز معاك طلب عرض السعر.": "Welcome to AL ZAIN 👋 Type a size or ask about any item, and I'll recommend the right one and help prepare your quote request.",
 "بيكتب...": "Typing...",
 "✓ أُضيف": "✓ Added",
 "📋 كمّل طلب عرض السعر": "📋 Continue quote request",
 "أقرب مقاس": "Closest size",
 "المساعد مش متاح دلوقتي، لكن دي أقرب نتائج من الكتالوج:": "The assistant isn't available right now, but here are the closest results from the catalog:",
 "المساعد مش متاح دلوقتي. ممكن تبعت طلبك من نموذج عرض السعر وهنرد عليك.": "The assistant isn't available right now. You can send your request through the quote form and we'll reply.",
 "حمّل تطبيق الزين على موبايلك": "Get the Al Zain app on your phone",
 "تثبيت": "Install",
 "تثبيت التطبيق": "Install the app",
 "للتثبيت: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»": "To install: tap Share, then “Add to Home Screen”"
};
  const WORDS = [["ميكانيكال سيل", "Mechanical Seal"], ["أويل سيل", "Oil Seal"], ["اويل سيل", "Oil Seal"], ["صاج مقفول", "Closed Metal Case"], ["من الكتالوج", "from the catalog"], ["كاوتشه كوبلن", "Coupling Rubber"], ["كاوتشة كوبلن", "Coupling Rubber"], ["كاوتشه كوبلنج", "Coupling Rubber"], ["كاوتشة كوبلنج", "Coupling Rubber"], ["ألماني", "German"], ["الماني", "German"], ["سويدي", "Swedish"], ["ايطالي", "Italian"], ["إيطالي", "Italian"], ["تايواني", "Taiwanese"], ["أمريكي", "American"], ["ياباني", "Japanese"], ["اسباني", "Spanish"], ["مصري", "Egyptian"], ["مستورده", "Imported"], ["مستورد", "Imported"], ["حراري", "Heat-resistant"], ["صاج", "Metal Case"], ["كومبريسور", "Compressor"], ["جيربوكس", "Gearbox"], ["تيفلون", "PTFE"], ["شفة", "Lip"], ["أورينج", "O-Ring"], ["كوبلنج", "Coupling"], ["كوبلن", "Coupling"], ["كاوتشه", "Rubber"], ["كاوتشة", "Rubber"], ["عدل", "Straight"], ["مركزين", "Dual-center"], ["مضغوط", "Compressed"], ["هرمي", "Conical"], ["زراعي", "Agricultural"], ["زراعى", "Agricultural"], ["قاعدة", "Seat"], ["قاعده", "Seat"], ["عالية", "High"], ["عاليه", "High"], ["بروحين", "Two-hole"], ["بروحيني", "Two-hole"], ["طبق", "Plate"], ["هوندا", "Honda"], ["فالنشة", "Flange"], ["فالنشه", "Flange"], ["مروحة", "Fan"], ["خابور", "Key"], ["املونيوم", "Aluminum"], ["حديد", "Steel"], ["زهر", "Cast iron"], ["محلي", "Local"], ["ترسيه", "Gear-type"], ["ترسي", "Gear-type"], ["نجمه", "Star"], ["انكودر", "Encoder"], ["صغير", "Small"], ["كبير", "Large"], ["احمر", "Red"], ["مخصوص", "Special"], ["رابر", "Rubber"], ["كونكورد", "Concord"], ["سيليكون", "Silicone"], ["كارتريدج", "Cartridge"], ["اكرتريدج", "Cartridge"], ["فليجيت", "Flygt"], ["كاوتشة (حبل)", "Rubber cord"], ["اسفنج (حبل)", "Sponge cord"], ["علبة", "Box"], ["بوصة", "Inch"], ["ألوان", "Colors"], ["ملل", "Metric"], ["كتالوج", "catalog"], ["سنه", "years"], ["مم", "mm"]];

  const AR = /[\u0600-\u06FF]/;
  const KEY = "alzainLang";
  const norm = s => String(s).replace(/\s+/g, " ").trim();

  /* ---------- الترجمة ---------- */
  const wordRes = WORDS.map(([a, e]) => [
    new RegExp("(?<![\\u0600-\\u06FF])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\u0600-\\u06FF])", "g"), e
  ]).sort((x, y) => y[0].source.length - x[0].source.length);

  function words(s) {
    let out = s;
    for (const [re, e] of wordRes) out = out.replace(re, e);
    return out;
  }

  /* ---------- ترجمة تلقائية بالذكاء الاصطناعي للنصوص الجديدة ---------- */
  const AUTO_URL = "/api/translate";
  const CACHE_KEY = "alzainAutoTr1";
  const AUTO_BATCH = 40;      /* عدد النصوص في الطلب الواحد */
  const AUTO_MAX = 150;       /* أقصى عدد نصوص جديدة في الزيارة الواحدة (لحماية رصيدك) */
  let autoCache = {};
  try { autoCache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") || {}; } catch (e) { autoCache = {}; }
  const autoPending = new Set();
  const autoFailed = new Set();
  let autoSent = 0, autoTimer = null, autoBusy = false;

  function saveAutoCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(autoCache)); } catch (e) {}
  }

  function queueAuto(core) {
    if (autoCache[core] || autoFailed.has(core) || autoPending.has(core)) return;
    if (core.length > 300 || location.protocol === "file:") return;
    if (autoSent + autoPending.size >= AUTO_MAX) return;
    autoPending.add(core);
    clearTimeout(autoTimer);
    autoTimer = setTimeout(flushAuto, 500);
  }

  async function flushAuto() {
    if (autoBusy || !autoPending.size) return;
    autoBusy = true;
    const batch = Array.from(autoPending).slice(0, AUTO_BATCH);
    batch.forEach(x => autoPending.delete(x));
    autoSent += batch.length;
    let changed = false;
    try {
      const res = await fetch(AUTO_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts: batch })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && Array.isArray(data.translations) && data.translations.length === batch.length) {
        batch.forEach((src, i) => {
          const out = String(data.translations[i] || "").trim();
          if (out && !AR.test(out)) { autoCache[src] = out; changed = true; }
          else autoFailed.add(src);
        });
        saveAutoCache();
      } else {
        batch.forEach(x => autoFailed.add(x));
      }
    } catch (e) {
      batch.forEach(x => autoFailed.add(x));
    }
    autoBusy = false;
    if (changed && lang === "en") refreshAll();
    if (autoPending.size) autoTimer = setTimeout(flushAuto, 500);
  }

  const t = x => lookup(norm(x));
  const PATTERNS = [
    [/^تمت إضافة «(.+)» إلى السلة$/, m => "Added “" + t(m[1]) + "” to the cart"],
    [/^تمت إضافة «(.+)» إلى طلب عرض السعر \((\d+)\)$/, m => "Added “" + t(m[1]) + "” to the quote request (" + m[2] + ")"],
    [/^تم وضع «(.+)» في نموذج عرض السعر$/, m => "“" + t(m[1]) + "” was placed in the quote form"],
    [/^📋 طلب عرض السعر \((\d+)\)$/, m => "📋 Quote request (" + m[1] + ")"],
    [/^✅ تم تجهيز طلبك \((\d+) منتج\) وفتح واتساب$/, m => "✅ Your request (" + m[1] + " products) is ready and WhatsApp is opening"],
    [/^نتائج الكتالوجات: (\d+) صنف$/, m => "Catalog results: " + m[1] + " items"],
    [/^نتائج الأورينجات: (\d+) صنف(?: \(نعرض أول (\d+)، اكتب المقاس بالكامل لتضييق النتائج\))?$/,
      m => "O-ring results: " + m[1] + " items" + (m[2] ? " (showing the first " + m[2] + ", type the full size to narrow down)" : "")],
    [/^أضف (.+) إلى السلة$/, m => "Add " + t(m[1]) + " to cart"],
    [/^⚠️ ينقصنا: (.+)$/, m => "⚠️ Missing: " + m[1]],
    [/^(.+) - من الكتالوج$/, m => t(m[1]) + " - from the catalog"],
    [/^صنف من كتالوج (.+)\. اطلب عرض سعر للتأكد من التوفر والمواصفات\.$/, m => "An item from the " + t(m[1]) + " catalog. Request a quote to confirm availability and specifications."],
    [/^صنف من كتالوج الأورينجات\. اطلب عرض سعر للتأكد من التوفر والمواصفات\.$/, () => "An item from the O-ring catalog. Request a quote to confirm availability and specifications."],
    [/^([A-Za-z][A-Za-z &-]*) – .+$/, m => m[1]]
  ];

  function lookup(core) {
    if (DICT[core]) return DICT[core];
    for (const [re, fn] of PATTERNS) {
      const m = core.match(re);
      if (m) return fn(m);
    }
    if (autoCache[core]) return autoCache[core];
    const w = words(core);
    /* لو لسه فيه عربي بعد القاموس والكلمات = نص جديد: ترجمه بالذكاء الاصطناعي */
    if (AR.test(w)) queueAuto(core);
    return w;
  }

  function translate(str) {
    const core = norm(str);
    if (!AR.test(core)) return str;
    const lead = (str.match(/^\s*/) || [""])[0];
    const trail = (str.match(/\s*$/) || [""])[0];
    return lead + lookup(core) + trail;
  }

  /* ---------- تطبيق على الصفحة ---------- */
  const orig = new WeakMap();   /* النص الأصلي لكل عقدة */
  const last = new WeakMap();   /* آخر ترجمة كتبناها (لتفادي التكرار) */
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  let lang = "ar";
  let observer = null;
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

  function doText(n) {
    const cur = n.nodeValue;
    if (!AR.test(cur) || last.get(n) === cur) return;
    orig.set(n, cur);
    const out = translate(cur);
    last.set(n, out);
    if (out !== cur) n.nodeValue = out;
  }

  function doAttrs(el) {
    for (const a of ATTRS) {
      const cur = el.getAttribute && el.getAttribute(a);
      if (!cur || !AR.test(cur)) continue;
      if (el.getAttribute("data-i18n-t-" + a) === cur) continue;
      el.setAttribute("data-i18n-o-" + a, cur);
      const out = translate(cur);
      el.setAttribute("data-i18n-t-" + a, out);
      if (out !== cur) el.setAttribute(a, out);
    }
  }

  function apply(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!SKIP.has(root.parentNode && root.parentNode.nodeName)) doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (SKIP.has(root.nodeName)) return; doAttrs(root); }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => (n.nodeType === 1 && SKIP.has(n.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = tw.nextNode())) { n.nodeType === 3 ? doText(n) : doAttrs(n); }
  }

  function restore() {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (orig.has(n) && n.nodeValue === last.get(n)) n.nodeValue = orig.get(n);
      orig.delete(n); last.delete(n);
    }
    document.querySelectorAll("*").forEach(el => {
      for (const a of ATTRS) {
        if (el.hasAttribute("data-i18n-o-" + a)) {
          if (el.getAttribute(a) === el.getAttribute("data-i18n-t-" + a)) el.setAttribute(a, el.getAttribute("data-i18n-o-" + a));
          el.removeAttribute("data-i18n-o-" + a);
          el.removeAttribute("data-i18n-t-" + a);
        }
      }
    });
  }

  const titleAr = document.title;

  /* إعادة ترجمة الصفحة كلها (بعد وصول ترجمات الذكاء الاصطناعي) */
  function refreshAll() {
    if (!observer) return;
    observer.disconnect();
    restore();
    apply(document.body);
    document.title = translate(titleAr);
    observe();
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver(list => {
      if (lang !== "en") return;
      observer.disconnect();
      for (const m of list) {
        if (m.type === "childList") m.addedNodes.forEach(n => apply(n));
        else if (m.type === "characterData") apply(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
      }
      observe();
    });
    observe();
  }
  function observe() {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS });
  }

  /* ---------- ستايل الاتجاه الإنجليزي ---------- */
  const css = document.createElement("style");
  css.textContent = [
    'html[lang="en"] body{direction:ltr;text-align:left}',
    /* الهيرو: يفضل النص على اليمين فوق التدرّج الكحلي */
    'html[lang="en"] .hero{direction:rtl}',
    'html[lang="en"] .hero-content{direction:ltr;text-align:left}',
    'html[lang="en"] .announcement .msg{direction:ltr}',
    'html[lang="en"] #sizeSearchInput{direction:ltr;text-align:left}',
    'html[lang="en"] .az-panel,html[lang="en"] .az-input,html[lang="en"] .pwa-bar{direction:ltr}',
    'html[lang="en"] .contact-txt strong{text-align:left}',
    'html[lang="en"] .az-launcher::after{content:"Smart Assistant" !important}',
    'html[lang="en"] .contact-strip .contact-cards>.contact-card:nth-child(n+4)::after{content:"Call" !important}',
    'html[lang="en"] .manager-message{border-right:1px solid #263B50;border-left:3px solid var(--gold)}',
    /* زر اللغة */
    '.lang-toggle{display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;',
    'padding:4px 12px;border:1px solid #d6ad57;border-radius:8px;background:transparent;color:#d6ad57;',
    "font-family:'Cairo',Arial,sans-serif;font-size:13px;font-weight:800;line-height:1.6;transition:.25s;white-space:nowrap}",
    '.lang-toggle:hover{background:#d6ad57;color:#101C2C}',
    '@media(max-width:800px){.lang-toggle{padding:4px 9px;font-size:12px}}'
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- زر التبديل ---------- */
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lang-toggle";
  btn.setAttribute("aria-label", "Change language");
  btn.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

  function mountButton() {
    const box = document.querySelector(".header-actions") || document.querySelector(".site-header");
    if (box) box.insertBefore(btn, box.firstChild);
    else document.body.appendChild(btn);
  }

  function setLang(next, silent) {
    lang = next === "en" ? "en" : "ar";
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === "en" ? "ltr" : "rtl";
    btn.textContent = lang === "en" ? "عربي" : "EN";
    if (observer) observer.disconnect();
    if (lang === "en") {
      apply(document.body);
      document.title = translate(titleAr);
      startObserver();
    } else {
      restore();
      document.title = titleAr;
    }
    if (!silent) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    document.dispatchEvent(new CustomEvent("alzain:lang", { detail: lang }));
  }
  window.setLang = setLang;

  function init() {
    mountButton();
    let saved = "ar";
    try { saved = localStorage.getItem(KEY) || "ar"; } catch (e) {}
    btn.textContent = "EN";
    if (saved === "en") setLang("en", true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
