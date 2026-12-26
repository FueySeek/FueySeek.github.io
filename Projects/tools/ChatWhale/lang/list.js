window.CHATWHALE_LOCALES = [
  {
    "code": "zh-Hans",
    "file": "zh-Hans.js",
    "nativeName": "简体中文"
  },
  {
    "code": "zh-Hant",
    "file": "zh-Hant.js",
    "nativeName": "繁體中文"
  },
  {
    "code": "lzh",
    "file": "lzh.js",
    "nativeName": "文言文"
  },
  {
    "code": "en-US",
    "file": "en-US.js",
    "nativeName": "English (United States)"
  },
  {
    "code": "en-GB",
    "file": "en-GB.js",
    "nativeName": "English (United Kingdom)"
  },
  {
    "code": "ja-JP",
    "file": "ja-JP.js",
    "nativeName": "日本語"
  },
  {
    "code": "ko-KR",
    "file": "ko-KR.js",
    "nativeName": "한국어"
  },
  {
    "code": "es-ES",
    "file": "es-ES.js",
    "nativeName": "Español (España)"
  },
  {
    "code": "fr-FR",
    "file": "fr-FR.js",
    "nativeName": "Français (France)"
  },
  {
    "code": "de-DE",
    "file": "de-DE.js",
    "nativeName": "Deutsch (Deutschland)"
  },
  {
    "code": "it-IT",
    "file": "it-IT.js",
    "nativeName": "Italiano (Italia)"
  },
  {
    "code": "pt-BR",
    "file": "pt-BR.js",
    "nativeName": "Português (Brasil)"
  },
  {
    "code": "ru-RU",
    "file": "ru-RU.js",
    "nativeName": "Русский"
  },
  {
    "code": "ar-SA",
    "file": "ar-SA.js",
    "nativeName": "العربية (السعودية)"
  },
  {
    "code": "hi-IN",
    "file": "hi-IN.js",
    "nativeName": "हिन्दी (भारत)"
  },
  {
    "code": "tr-TR",
    "file": "tr-TR.js",
    "nativeName": "Türkçe (Türkiye)"
  },
  {
    "code": "vi-VN",
    "file": "vi-VN.js",
    "nativeName": "Tiếng Việt"
  },
  {
    "code": "th-TH",
    "file": "th-TH.js",
    "nativeName": "ไทย (ประเทศไทย)"
  },
  {
    "code": "id-ID",
    "file": "id-ID.js",
    "nativeName": "Bahasa Indonesia"
  },
  {
    "code": "nl-NL",
    "file": "nl-NL.js",
    "nativeName": "Nederlands (Nederland)"
  },
  {
    "code": "pl-PL",
    "file": "pl-PL.js",
    "nativeName": "Polski (Polska)"
  }
];
window.CHATWHALE_LOCALE_ORDER = window.CHATWHALE_LOCALES.map((item) => item.code);
window.CHATWHALE_LOCALE_FILES = {};
window.CHATWHALE_LOCALES.forEach((item) => {
  window.CHATWHALE_LOCALE_FILES[item.code] = item.file;
});
