import { ExternalLink, Share2 } from 'lucide-react'
import { useTranslations } from '@shared/i18n'

import { getCallUrl } from '../lib/get-call-url'
import type { IRowActionView } from '../types'

export const useRowActionItems = (callId: string): readonly IRowActionView[] => {
  const t = useTranslations()

  return [
    {
      id: 'open',
      label: t.goTo,
      icon: ExternalLink,
      onSelect: () => {
        window.open(getCallUrl(callId), '_blank')
      },
    },
    {
      id: 'share',
      label: t.share,
      icon: Share2,
      onSelect: () => {
        // clipboard is unavailable in insecure contexts — silent fallback is fine
        void navigator.clipboard.writeText(getCallUrl(callId)).catch(() => undefined)
      },
    },
  ]
}
