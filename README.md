# Chess | شطرنج

لعبة شطرنج بالعربي والإنجليزي. العب لوحدك ضد الكمبيوتر بثلاث مستويات، أو مع صديق على نفس الجهاز، أو أونلاين بكود غرفة. اللعب الأونلاين يحتاج إنترنت واتصال WebRTC بين اللاعبين.

أونلاين: «لعبة جديدة» محتاجة موافقة الطرف التاني، واللعبة هتبدأ من الأول لما يوافق. كل النوافذ في اللعبة متصممة جوه اللعبة نفسها، مفيش نوافذ من المتصفح.

## التثبيت

- افتح رابط اللعبة عبر HTTPS في المتصفح واضغط «ثبّت التطبيق» أو اختار التثبيت من قائمة المتصفح.
- على iPhone أو iPad: افتح اللعبة في Safari، اضغط «مشاركة»، واختار «إضافة إلى الشاشة الرئيسية».
- بعد أول فتح على الإنترنت واكتمال تحميل الملفات، تقدر تلعب ضد الكمبيوتر أو مع صديق على نفس الجهاز من غير نت.
- لو فتحت `index.html` مباشرة من الملفات، تقدر تلعب لكن مش هتقدر تثبّتها كتطبيق من النسخة المحلية.

## Run or host

Keep these files together in the same directory. No build step or API key is required. For local testing, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`. To make installation available on other devices, serve this directory over HTTPS. For GitHub Pages, use Settings → Pages → Deploy from a branch, and choose `main` and `/(root)`.

The local chess engine runs in a Web Worker. The bundled PeerJS code is only used for online rooms. The service worker caches the app files but does not cache game connections. Increment `RELEASE` in `sw.js` when changing app files; the next release takes over when existing app tabs have been closed.
