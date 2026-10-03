import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import arTranslation from "./locales/ar.json";
import enTranslation from "./locales/en.json";

const resources = {
  ar: { translation: arTranslation },
  en: { translation: enTranslation },
};

const SUPPORTED_LANGS = ["ar", "en"];
const DEFAULT_LANG = "en";

const updateDocumentDirection = (lng: string) => {
  const direction = lng.startsWith("ar") ? "rtl" : "ltr";
  document.documentElement.dir = direction;
  document.documentElement.lang = lng;
};

// One-time forced reset: clears old "ar" default (runs once per browser)
if (!localStorage.getItem("i18nReset-v3")) {
  localStorage.removeItem("i18nextLng");
  localStorage.setItem("i18nReset-v3", "1");
}

// Read stored preference, fallback to "en"
const stored = localStorage.getItem("i18nextLng");
const initialLang = stored && SUPPORTED_LANGS.includes(stored) ? stored : DEFAULT_LANG;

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
  localStorage.setItem("i18nextLng", lng);
  updateDocumentDirection(lng);
});

export default i18n;

