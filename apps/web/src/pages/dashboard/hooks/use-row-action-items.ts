import { getCallUrl } from '../lib/get-call-url';
import type { IRowActionView } from '../types';
import { ExternalLink, Share2 } from 'lucide-react';

import { useTranslations } from '@shared/i18n';

export const useRowActionItems = (callId: string): readonly IRowActionView[] => {
  const t = useTranslations();

  return [
    {
      id: 'open',
      label: t('rowActions.goTo'),
      icon: ExternalLink,
      onSelect: () => {
        window.open(getCallUrl(callId), '_blank');
      },
    },
    {
      id: 'share',
      label: t('rowActions.share'),
      icon: Share2,
      onSelect: () => {
        void navigator.clipboard.writeText(getCallUrl(callId)).catch(() => undefined);
      },
    },
  ];
};
