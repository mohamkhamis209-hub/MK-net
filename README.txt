MK-NET WEBSITE — دليل التشغيل
================================

1) ارفع محتويات مجلد MK-NET-Website إلى public_html أو مجلد موقعك.
2) ارفع ملفات التطبيقات إلى مجلد downloads بالأسماء التالية:
   - Android: downloads/MK-net.apk
   - Windows: downloads/MK-net.exe
   - Mac: downloads/MK-net.dmg
     أو downloads/MK-net.pkg (ثم غيّر macFile في assets/MK-net-config.js إلى MK-net.pkg)
3) افتح assets/MK-net-config.js لتحديث أرقام الإصدارات.
4) بعد نشر تطبيق iPhone/iPad، ضع رابط App Store أو TestFlight في iosUrl داخل نفس الملف.
5) لتحديث الأخبار، افتح index.html وابحث عن قسم id="changelog" وعدّل نص التحديث.

مهم:
- الموقع ثابت (HTML/CSS/JS) ولا يحتاج قاعدة بيانات أو PHP.
- زر التحميل لا يتفعّل إلا عندما يكون الملف موجوداً على المسار المتوقع. بعض الاستضافات تمنع HEAD؛ في هذه الحالة اختبر زر التحميل بعد الرفع أو أخبر المطور ليضبط فحص التوفر.
- iOS/iPadOS لا يوزعان عادةً بملف APK/EXE مباشر؛ استخدم App Store أو TestFlight أو وسيلة توزيع Apple المناسبة.
- لا توجد لوحة رفع ملفات عامة لحماية الموقع من رفع ملفات غير مصرح بها. أضف الملفات من مدير ملفات الاستضافة أو FTP.
- اسم الموقع: MK-NET | Smart Network Manager
- الاسم الأساسي لملفات البرامج: MK-net ثم الامتداد.

الملفات:
index.html
assets/MK-net.css
assets/MK-net.js
assets/MK-net-config.js
assets/MK-net-founder.webp
assets/MK-net.ico
downloads/ (ضع ملفات التطبيقات هنا)
screenshots/ (صور لقطات التطبيق الاختيارية)

تحديث مهم للمعاينة المحلية:
- النسخة المعدلة تفعّل أزرار Android وWindows وMac مباشرة لأن المتصفح لا يستطيع فحص الملفات المحلية عبر HEAD عند فتح index.html باستخدام file://.
- إذا ضغطت زر ملف غير موجود أو اسمه مختلف، سيظهر أن الملف غير متاح. تأكد من تطابق الاسم والحروف الكبيرة/الصغيرة والمسار.
- للتأكد من كل الوظائف محلياً، يفضّل تشغيل الموقع عبر خادم محلي (مثل Live Server في VS Code) بدلاً من فتح الملف مباشرة.


إعداد زر Windows:
- تأكد أن ملف exe موجود داخل مجلد downloads بجانب index.html (داخل downloads تحديداً).
- الاسم الافتراضي المطلوب: MK-net.exe
- إذا كان اسم ملفك مختلفاً، افتح assets/MK-net-config.js وعدّل windowsFile ليطابق الاسم الحقيقي، مثال:
  windowsFile: "MK-net_Windows_v1.4.exe",
- إذا أردت إظهار "قريباً" بدلاً من زر التحميل، غيّر:
  windowsComingSoon: true
- لإرجاع زر التحميل، غيّرها إلى:
  windowsComingSoon: false
- بعد تعديل الملف احفظه ثم حدّث الصفحة تحديثاً إجبارياً (Ctrl+F5).
- ملاحظة: المتصفح قد يعرض تحذيراً أمنياً عند تنزيل ملفات EXE؛ هذا لا يعني بالضرورة أن رابط الموقع معطّل. اختر الاحتفاظ بالملف فقط إذا كنت تثق بمصدره.
