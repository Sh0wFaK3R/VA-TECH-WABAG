بناء ملف APK (للموبايل) وملف EXE (للابتوب) — مرة واحدة، من غير ما تنزّل أي برامج
===========================================================================
الفكرة: بترفع الفولدر ده على GitHub (مجاني) وهو بيبني الملفين على سيرفراتهم، وانت بتنزّلهم جاهزين.

الخطوات:
1) اعمل حساب مجاني على github.com ثم New repository (اسمه أي حاجة، خليه Public أو Private).
2) ارفع محتويات الفولدر ده كلها: Add file > Upload files، واسحب كل الملفات والفولدرات (www و scripts و.github وباقي الملفات).
   * لو فولدر ".github" ما اترفعش (لأن اسمه بيبدأ بنقطة): اعمل Add file > Create new file، واكتب في الاسم:
     .github/workflows/build.yml  وانسخ جواه محتوى الملف اللي في الفولدر.
3) افتح تبويب Actions > build-apps > Run workflow. استنى 5 إلى 10 دقايق.
4) افتح التشغيل المخلّص، ونزّل من تحت Artifacts:
   - windows-exe : جواه ملفين: Setup (تثبيت) و SaddleTemplate بدون تثبيت (Portable).
   - android-apk : جواه app-debug.apk
5) للمشاركة بسهولة: اعمل Tag بإسم v1.0 (Releases > Create new release) وهيطلعلك صفحة تحميل فيها الملفين، ابعت رابطها لأي حد.

التثبيت:
- الموبايل: ابعت app-debug.apk لنفسك (واتساب/درايف)، افتحه، واسمح بـ «التثبيت من مصادر غير معروفة». لو ظهرت رسالة Play Protect اختار «تثبيت على أي حال».
- اللابتوب: شغّل SaddleTemplate Setup. لو ظهرت شاشة SmartScreen اضغط «More info» ثم «Run anyway» (لأن الملف مش موقّع تجارياً).
- بعد التثبيت الحساب والشرح والـ PDF كلها بتشتغل من غير إنترنت.

ملاحظات:
- الـ APK ده من نوع Debug: مناسب للتثبيت المباشر والمشاركة، مش للنشر على Google Play.
- في الموبايل زرار التحميل بيفتح قائمة «حفظ / مشاركة» بدل التحميل المباشر.

لتحديث التطبيق بعد أي تعديل:
- في الـ Repository افتح فولدر saddle-build/www (أو www لو الملفات في الجذر) وارفع index.html الجديد فوق القديم (Add file > Upload files).
- شغّل Actions > build-apps > Run workflow، وهتلاقي إصدار جديد برقم أكبر في Releases.

صفحة تحميل للناس (GitHub Pages):
1) الـ Repository لازم يكون Public.
2) Settings > Pages > Build and deployment > Source: اختار "GitHub Actions".
3) ارفع landing/index.html و package.json الجدد وعدّل build.yml، وشغّل Actions > build-apps > Run workflow.
4) بعد ما يخلص هتلاقي الرابط في Settings > Pages (شكله https://اسمك.github.io/اسم-الريبو/) — ده الرابط اللي تبعته للناس.
