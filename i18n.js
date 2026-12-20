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
  "كلمة رئيس مجلس الإدارة": "Chairman's Message",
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
 "رئيس مجلس الإدارة": "Chairman of the Board",
  "م/ فريد أشرف - رئيس مجلس الإدارة": "Eng. Farid Ashraf - Chairman of the Board",
     "م/ حسين محمد": "Eng. Hussein Mohamed",
 "الرئيس التنفيذي": "Chief Executive Officer",
      "كلمة الرئيس التنفيذي": "CEO's Message",
 "نجاحكم هو": "Your success is",
 "هدفنا": "our goal",
 "نؤمن في AL ZAIN OIL SEAL أن نجاح عملائنا هو نجاحنا. لذلك نحرص على توفير المنتج المناسب بالمقاس الصحيح وفي الوقت المحدد، مع دعم فني واضح وأسعار عادلة. فريقنا جاهز دائمًا للإجابة عن استفساراتكم وتجهيز عروض الأسعار بسرعة، ونعمل كل يوم على تطوير خدماتنا لنكون شريككم الأقرب في استمرار الإنتاج. شكرًا لثقتكم.": "At AL ZAIN OIL SEAL, we believe our customers' success is our success. That is why we make sure to provide the right product in the right size, on time, with clear technical support and fair prices. Our team is always ready to answer your questions and prepare quotes quickly, and every day we work on improving our services to be your closest partner in keeping production running. Thank you for your trust.",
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

  /* يستبدل الكلمات العربية المعروفة (WORDS) بالإنجليزي داخل أي نص */
  function words(core) {
    let s = core;
    for (const [re, e] of wordRes) s = s.replace(re, e);
    return s;
  }

   /* ---------- اللغات المدعومة ---------- */
  const LANGS = {
    ar: { name: "العربية", dir: "rtl" },
    en: { name: "English",  dir: "ltr" },
    fr: { name: "Français", dir: "ltr" },
    de: { name: "Deutsch",  dir: "ltr" },
    tr: { name: "Türkçe",   dir: "ltr" },
    es: { name: "Español",  dir: "ltr" },
    zh: { name: "中文",      dir: "ltr" }
  };
  let lang = "ar";

  /* ---------- ترجمة تلقائية بالذكاء الاصطناعي ---------- */
  const AUTO_URL = "/api/translate";
  const CACHE_KEY = "alzainAutoTr2";
  const AUTO_BATCH = 20;     /* حجم الدفعة (أصغر = أضمن للتركي والصيني) */
  const AUTO_MAX = 1200;     /* أقصى عدد نصوص جديدة لكل لغة (مش للزيارة كلها) */
  const AUTO_RETRIES = 3;    /* عدد محاولات الدفعة الفاشلة قبل ما نستسلم */
  let autoCache = {};
  try {
    autoCache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") || {};
    const old = JSON.parse(localStorage.getItem("alzainAutoTr1") || "null");
    if (old && !autoCache.en) autoCache.en = old;
  } catch (e) { autoCache = {}; }
  /* ترجمات ثابتة للأسماء والألقاب (بتتغلّب على ترجمة الذكاء الاصطناعي) */
  const PRESET = {
    fr: {
      "رئيس مجلس الإدارة": "Président du Conseil d'administration",
      "الرئيس التنفيذي": "Directeur général (CEO)"
    },
    de: {
      "رئيس مجلس الإدارة": "Vorsitzender des Verwaltungsrats",
      "الرئيس التنفيذي": "Geschäftsführer (CEO)"
    },
    tr: {
      "الرئيس التنفيذي": "Genel Müdür (CEO)"
    },
    es: {
      "رئيس مجلس الإدارة": "Presidente del Consejo de Administración",
      "الرئيس التنفيذي": "Director ejecutivo (CEO)"
    },
    zh: {
      "رئيس مجلس الإدارة": "董事长",
      "الرئيس التنفيذي": "首席执行官",
      "م/ فريد أشرف": "法里德·阿什拉夫 工程师",
      "م/ حسين محمد": "侯赛因·穆罕默德 工程师"
    }
  };
  Object.keys(PRESET).forEach(function (l) {
    autoCache[l] = Object.assign(autoCache[l] || {}, PRESET[l]);
  });
  const autoPending = new Map();   /* key -> {lang, core, src} */
  const autoFailed = new Set();
  const autoSentBy = {};           /* عدّاد منفصل لكل لغة */
  const autoTries = new Map();     /* key -> عدد المحاولات الفاشلة */
  let autoTimer = null, autoBusy = false;
  const ck = (l, core) => l + "|" + core;
  const getAuto = (l, core) => autoCache[l] && autoCache[l][core];

  function saveAutoCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(autoCache)); } catch (e) {}
  }

  function queueAuto(l, core, src) {
    const k = ck(l, core);
    if (getAuto(l, core) || autoFailed.has(k) || autoPending.has(k)) return;
   if ((src || core).length > 1200 || location.protocol === "file:") return;
    if ((autoSentBy[l] || 0) >= AUTO_MAX) return;
    autoSentBy[l] = (autoSentBy[l] || 0) + 1;
    autoPending.set(k, { lang: l, core, src: src || core });
    clearTimeout(autoTimer);
    autoTimer = setTimeout(flushAuto, 500);
  }

  /* لو الدفعة فشلت: نرجّعها للطابور (لحد 3 محاولات) بدل ما نقفلها نهائيًا */
  function failBatch(batch) {
    batch.forEach(v => {
      const k = ck(v.lang, v.core);
      const n = (autoTries.get(k) || 0) + 1;
      autoTries.set(k, n);
      if (n >= AUTO_RETRIES) autoFailed.add(k);
      else autoPending.set(k, v);
    });
  }

  async function flushAuto() {
    if (autoBusy || !autoPending.size) return;
    autoBusy = true;
    const l = autoPending.values().next().value.lang;
    const batch = [];
    for (const v of autoPending.values()) {
      if (v.lang === l) batch.push(v);
      if (batch.length >= AUTO_BATCH) break;
    }
    batch.forEach(v => autoPending.delete(ck(v.lang, v.core)));
    let changed = false, failed = false;
    try {
      const res = await fetch(AUTO_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts: batch.map(v => v.src), target: l })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && Array.isArray(data.translations) && data.translations.length === batch.length) {
        batch.forEach((v, i) => {
          const out = String(data.translations[i] || "").trim();
          if (out && !AR.test(out)) {
            (autoCache[l] = autoCache[l] || {})[v.core] = out;
            changed = true;
          } else autoFailed.add(ck(l, v.core));
        });
        saveAutoCache();
      } else { failBatch(batch); failed = true; }
    } catch (e) { failBatch(batch); failed = true; }
    autoBusy = false;
    if (changed && lang === l) refreshAll();
    if (autoPending.size) autoTimer = setTimeout(flushAuto, failed ? 3000 : 700);
  }

  /* ---------- الترجمة ---------- */
  const t = x => lookupEn(norm(x));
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

  /* الإنجليزي (القاموس + الأنماط + الكلمات) */
  function lookupEn(core) {
    if (DICT[core]) return DICT[core];
    for (const [re, fn] of PATTERNS) {
      const m = core.match(re);
      if (m) return fn(m);
    }
    const c = getAuto("en", core);
    if (c) return c;
    const w = words(core);
    if (lang === "en" && AR.test(w)) queueAuto("en", core, core);
    return w;
  }

  /* أي لغة: نبدأ من الإنجليزي ونترجمه للغة المطلوبة */
  function lookup(core) {
    const en = lookupEn(core);
    if (lang === "en") return en;
    const c = getAuto(lang, core);
    if (c) return c;
    if (!AR.test(en) && !/\p{L}/u.test(en)) return en;   /* رموز فقط مثل → */
    queueAuto(lang, core, AR.test(en) ? core : en);
    return en;   /* نعرض الإنجليزي لحد ما توصل الترجمة */
  }

  function translate(str) {
    const core = norm(str);
    if (!AR.test(core)) return str;
    const lead = (str.match(/^\s*/) || [""])[0];
    const trail = (str.match(/\s*$/) || [""])[0];
    return lead + lookup(core) + trail;
  }

  /* ---------- تطبيق على الصفحة ---------- */
  const orig = new WeakMap();
  const last = new WeakMap();
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  let observer = null;
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

  function doText(n) {
    const cur = n.nodeValue;
    if (!AR.test(cur) || last.get(n) === cur) return;
    const p = n.parentNode;
    if (p && p.closest && p.closest(".lang-toggle")) return;   /* ما نترجمش قايمة اللغات */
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

  function refreshAll() {
    if (!observer || lang === "ar") return;
    observer.disconnect();
    restore();
    apply(document.body);
    document.title = translate(titleAr);
    observe();
  }

  function startObserver() {
    if (!observer) {
      observer = new MutationObserver(list => {
        if (lang === "ar") return;
        observer.disconnect();
        for (const m of list) {
          if (m.type === "childList") m.addedNodes.forEach(n => apply(n));
          else if (m.type === "characterData") apply(m.target);
          else if (m.type === "attributes") doAttrs(m.target);
        }
        observe();
      });
    }
    observe();
  }
  function observe() {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS });
  }

  /* ---------- ستايل اللغات غير العربية ---------- */
  const UI = {
    en: ["Smart Assistant", "Call"],
    fr: ["Assistant intelligent", "Appeler"],
    de: ["Intelligenter Assistent", "Anrufen"],
    tr: ["Akıllı Asistan", "Ara"],
    es: ["Asistente inteligente", "Llamar"],
    zh: ["智能助手", "致电"]
  };
  const rules = [
    'html:not([lang="ar"]) body{direction:ltr;text-align:left}',
    'html:not([lang="ar"]) .hero{direction:rtl}',
    'html:not([lang="ar"]) .hero-content{direction:ltr;text-align:left}',
    'html:not([lang="ar"]) .announcement .msg{direction:ltr}',
    'html:not([lang="ar"]) #sizeSearchInput{direction:ltr;text-align:left}',
    'html:not([lang="ar"]) .az-panel,html:not([lang="ar"]) .az-input,html:not([lang="ar"]) .pwa-bar{direction:ltr}',
    'html:not([lang="ar"]) .contact-txt strong{text-align:left}',
    'html:not([lang="ar"]) .manager-message{border-right:1px solid #263B50;border-left:3px solid var(--gold)}',
    'html[lang="zh"] body{font-family:"Cairo","PingFang SC","Microsoft YaHei","Noto Sans SC",Arial,sans-serif}',
    '.lang-toggle{position:relative;display:inline-block}',
".lang-cur{display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:4px 10px;border:1px solid #d6ad57;border-radius:8px;background:transparent;color:#d6ad57;font-family:'Cairo',Arial,sans-serif;font-size:13px;font-weight:800;line-height:1.6;transition:.25s;white-space:nowrap}",
'.lang-cur:hover{background:#d6ad57;color:#101C2C}',
'.lang-menu{position:absolute;top:calc(100% + 6px);inset-inline-end:0;margin:0;padding:4px;list-style:none;min-width:140px;background:#101C2C;border:1px solid #d6ad57;border-radius:10px;z-index:99999;direction:ltr;box-shadow:0 8px 24px rgba(0,0,0,.4)}',
'.lang-menu[hidden]{display:none}',
".lang-menu li{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;color:#F7D867;font-family:'Cairo',Arial,sans-serif;font-size:13px;font-weight:700;white-space:nowrap}",
'.lang-menu li:hover{background:#d6ad57;color:#101C2C}',
'@media(max-width:800px){.lang-cur{padding:4px 6px;font-size:12px}}'
  ];
  Object.keys(UI).forEach(l => {
    rules.push('html[lang="' + l + '"] .az-launcher::after{content:"' + UI[l][0] + '" !important}');
    rules.push('html[lang="' + l + '"] .contact-strip .contact-cards>.contact-card:nth-child(n+4)::after{content:"' + UI[l][1] + '" !important}');
  });
  const css = document.createElement("style");
  css.textContent = rules.join("\n");
  document.head.appendChild(css);

  /* ---------- قائمة اختيار اللغة ---------- */
  const FLAGS = { ar: "eg", en: "gb", fr: "fr", de: "de", tr: "tr", es: "es", zh: "cn" };
const flagImg = c =>
  '<img src="https://flagcdn.com/w40/' + FLAGS[c] + '.png" srcset="https://flagcdn.com/w80/' + FLAGS[c] +
  '.png 2x" width="20" height="15" alt="" style="border-radius:2px;object-fit:cover;display:block">';

const btn = document.createElement("div");
btn.className = "lang-toggle";

const cur = document.createElement("button");
cur.type = "button";
cur.className = "lang-cur";
cur.setAttribute("aria-label", "Language");
cur.setAttribute("aria-haspopup", "listbox");

const menu = document.createElement("ul");
menu.className = "lang-menu";
menu.setAttribute("role", "listbox");
menu.hidden = true;

Object.keys(LANGS).forEach(c => {
  const li = document.createElement("li");
  li.setAttribute("role", "option");
  li.innerHTML = flagImg(c) + "<span>" + LANGS[c].name + "</span>";
  li.addEventListener("click", () => { menu.hidden = true; setLang(c); });
  menu.appendChild(li);
});

cur.addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; });
document.addEventListener("click", () => { menu.hidden = true; });
btn.append(cur, menu);

function setBtn(c) {
  cur.innerHTML = flagImg(c) + "<span>" + LANGS[c].name + "</span><span>▾</span>";
}
setBtn("ar");
  function mountButton() {
    const box = document.querySelector(".header-actions") || document.querySelector(".site-header");
    if (box) box.insertBefore(btn, box.firstChild);
    else document.body.appendChild(btn);
  }

  function setLang(next, silent) {
    lang = LANGS[next] ? next : "ar";
    const h = document.documentElement;
    h.lang = lang;
    h.dir = LANGS[lang].dir;
   setBtn(lang);
    if (observer) observer.disconnect();
    restore();   /* نرجع للعربي الأول، وبعدين نترجم للغة الجديدة */
    if (lang !== "ar") {
      apply(document.body);
      document.title = translate(titleAr);
      startObserver();
    } else {
      document.title = titleAr;
    }
    if (!silent) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    document.dispatchEvent(new CustomEvent("alzain:lang", { detail: lang }));
  }
  window.setLang = setLang;
  /* ألقاب الشارات (إنجليزي في الأصل فمحتاجة ترجمة يدوية) */
  const TAGS = {
    chairman: {
      en: "Chairman of the Board",
      fr: "Président du Conseil d'administration",
      de: "Vorsitzender des Verwaltungsrats",
      tr: "Yönetim Kurulu Başkanı",
      es: "Presidente del Consejo de Administración",
      zh: "董事长"
    },
    ceo: {
      en: "CEO · Chief Executive Officer",
      fr: "CEO · Directeur général",
      de: "CEO · Geschäftsführer",
      tr: "CEO · Genel Müdür",
      es: "CEO · Director ejecutivo",
      zh: "CEO · 首席执行官"
    }
  };
  document.addEventListener("alzain:lang", function (e) {
    document.querySelectorAll(".ceo-tag[data-tag]").forEach(function (el) {
      var m = TAGS[el.dataset.tag];
      if (m) el.textContent = m[e.detail] || m.en;
    });
  });
  function init() {
    mountButton();
    let saved = "ar";
    try { saved = localStorage.getItem(KEY) || "ar"; } catch (e) {}
    setBtn("ar");
    if (LANGS[saved] && saved !== "ar") setLang(saved, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
