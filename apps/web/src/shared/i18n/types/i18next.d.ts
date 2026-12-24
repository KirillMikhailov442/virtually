import 'i18next';

import type ruJson from '../locales/ru.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: {
      translation: typeof ruJson;
    };
  }
}
