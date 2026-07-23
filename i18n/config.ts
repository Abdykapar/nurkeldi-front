import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ky from "./locales/ky.json";
import ru from "./locales/ru.json";
import en from "./locales/en.json";

export const DEFAULT_LANGUAGE = "ru";
export const LANGUAGE_STORAGE_KEY = "nurkeldi-language";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      ky: { translation: ky },
      ru: { translation: ru },
      en: { translation: en },
    },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
