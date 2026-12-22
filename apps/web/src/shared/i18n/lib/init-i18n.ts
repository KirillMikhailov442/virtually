import enJson from '../locales/en.json';
import ruJson from '../locales/ru.json';
import { DEFAULT_LOCALE, Locale, LOCALE_STORAGE_KEY } from '../model/locales.const';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources: Record<Locale, { translation: typeof ruJson }> = {
  [Locale.Ru]: { translation: ruJson },
  [Locale.En]: { translation: enJson },
};

const getStoredLocale = (): Locale => {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);

    if (stored !== null && Object.values(Locale).includes(JSON.parse(stored) as Locale)) {
      return JSON.parse(stored) as Locale;
    }
  } catch {
    return DEFAULT_LOCALE;
  }

  return DEFAULT_LOCALE;
};

void i18next.use(initReactI18next).init({
  lng: getStoredLocale(),
  fallbackLng: DEFAULT_LOCALE,
  resources,
  react: { useSuspense: false },
  interpolation: { escapeValue: false },
});
