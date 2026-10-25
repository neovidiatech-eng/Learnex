import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import arTranslation from "./locales/ar.json";
import enTranslation from "./locales/en.json";

const resources = {
  ar: { translation: arTranslation },
  en: { translation: enTranslation },
};

import dayjs from "dayjs";
import "dayjs/locale/ar";
import "dayjs/locale/en";

export const SUPPORTED_LANGS = ["ar", "en"];
export const DEFAULT_LANG = "ar";

export const updateDocumentDirection = (lng: string) => {
  const isArabic = lng.startsWith("ar");
  const direction = isArabic ? "rtl" : "ltr";
  document.documentElement.dir = direction;
  document.documentElement.lang = lng;
  dayjs.locale(isArabic ? "ar" : "en");
  if (isArabic) {
    document.body.classList.add("font-arabic");
  } else {
    document.body.classList.remove("font-arabic");
  }
};

// Read stored preference, fallback to "ar"
const stored = localStorage.getItem("i18nextLng");
const initialLang = stored && SUPPORTED_LANGS.includes(stored.split("-")[0]) 
  ? stored.split("-")[0] 
  : DEFAULT_LANG;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initialLang,
    fallbackLng: DEFAULT_LANG,
    supportedLngs: SUPPORTED_LANGS,
    interpolation: { escapeValue: false },
  });

updateDocumentDirection(initialLang);

i18n.on("languageChanged", (lng) => {
  const normalized = lng.split("-")[0];
  localStorage.setItem("i18nextLng", normalized);
  updateDocumentDirection(normalized);
});

export default i18n;
