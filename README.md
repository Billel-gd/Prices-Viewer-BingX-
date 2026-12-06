# Prices Viewer

تطبيق لمراقبة أسعار الأسهم والمؤشرات والعملات الرقمية مع محفظة وتنبيهات وشارت TradingView.

مصادر الأسعار في هذه النسخة: BingX Spot وBingX USDT-M Perpetual، وBingX TradFi للأسهم والمؤشرات والسلع غير المشفرة (مثل عقود الذهب والفضة) عندما يكون العقد مدرجاً ومتاحاً عبر واجهات BingX العامة.

## ملفات المشروع
- `index.html`: واجهة التطبيق والمنطق الأساسي.
- `manifest.json`: إعدادات تثبيت PWA.
- `service-worker.js`: تخزين ملفات التطبيق الأساسية ودعم فتح الواجهة دون اتصال بعد أول زيارة ناجحة.
- `icon-192.png` و`icon-512.png`: أيقونات التطبيق.

## النشر
انشر الملفات جميعها في المجلد نفسه على استضافة HTTPS مثل GitHub Pages. يتطلب تثبيت PWA وService Worker اتصال HTTPS (أو localhost أثناء التطوير).

## ملاحظات
- بيانات المحفظة محفوظة محليًا في LocalStorage على الجهاز والمتصفح نفسه.
- بيانات الأسعار تتطلب اتصالاً بالإنترنت. تُحدّث هذه النسخة الأسعار دورياً عبر واجهات BingX العامة (REST)، ولا تستخدم مفاتيح API.
- أسعار الأسهم والمؤشرات هنا هي أسعار عقود BingX TradFi وليست أسعار الأسهم/المؤشرات الفورية في البورصات. لا يظهر سعر للأصل إذا لم يمكن مطابقة عقده في قائمة BingX TradFi. تُعرض حالة توضيحية عند غياب العقد أو السعر، ولا تُستخدم أسعار تقديرية.
- الشارتات والتقويم الاقتصادي المضمّنان من TradingView يظلان خدمات خارجية، ولا يعني ذلك أن بيانات الشارت مصدرها BingX.
- وضع عدم الاتصال يتيح فتح واجهة التطبيق والبيانات المحلية المخزنة، لكنه لا يوفر أسعارًا لحظية.

## V8 TradFi matching improvements
- Normalizes BingX contract symbols before joining schedule, ticker, and latest-price responses.
- Adds a narrow correction for the legacy `QBTZ` typo to `QBTS` and fixes the default watchlist entry.
- Distinguishes contracts not present in the public schedule from listed contracts without a current price.
- Writes per-symbol missing-price reasons to the browser console; no synthetic prices are generated.


## V9 leveraged stock products
- Adds QBTX and QBTZ as separate BingX TradFi stock instruments alongside QBTS.
- Removes the incorrect legacy alias that mapped QBTZ to QBTS.
- Migrates saved watchlists by appending QBTX and QBTZ when QBTS is present, without overwriting existing assets.
- Displays 2X LONG / 2X SHORT labels while retrieving each product's own BingX contract ticker and price.
- Uses identity-based matching for other explicitly added TradFi tickers; no underlying-stock price is substituted for a leveraged product.
