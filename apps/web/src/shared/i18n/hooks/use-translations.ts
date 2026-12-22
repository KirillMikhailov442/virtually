import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';

export const useTranslations = (): TFunction => {
  const { t } = useTranslation();

  return t;
};
