import React from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.split("-")[0] || "en";

  const toggleLanguage = () => {
    const nextLang = currentLang === "ar" ? "en" : "ar";
    i18n.changeLanguage(nextLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 cursor-pointer ${className}`}
      title={currentLang === "ar" ? "Switch to English" : "التحويل إلى العربية"}
    >
      <Globe className="w-4 h-4 text-gray-500" />
      <span>{currentLang === "ar" ? "English" : "العربية"}</span>
    </button>
  );
};

export default LanguageSwitcher;
