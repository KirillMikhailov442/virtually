export enum Locale {
  Ru = 'ru',
  En = 'en',
}

export const LOCALE_STORAGE_KEY = 'virtually:locale';

export const DEFAULT_LOCALE: Locale = Locale.Ru;

export const LOCALES: readonly Locale[] = Object.values(Locale);
