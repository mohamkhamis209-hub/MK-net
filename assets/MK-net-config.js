/* إعدادات التحميل — عدّل القيم فقط عند الحاجة */
window.MKNET_CONFIG = {
  versions: {
    android: "1.0.0",
    windows: "1.0.0",
    mac: "1.0.0",
    ios: "قريباً"
  },

  /* أسماء الملفات داخل مجلد downloads — يجب أن تطابق الاسم الحقيقي حرفياً */
  androidFile: "MK-net.apk",
  windowsFile: "https://github.com/mohamkhamis209-hub/MK-NET-/releases/download/v1.0.0/MK-net.exe",
  macFile: "MK-net.dmg",  // أو MK-net.pkg

  /* غيّر القيمة إلى true لإظهار "قريباً" وتعطيل زر التحميل */
  androidComingSoon: false,
  windowsComingSoon: false,
  macComingSoon: true,

  /* ضع رابط App Store أو TestFlight بعد نشر نسخة iPhone/iPad */
  iosUrl: ""
};
