import type { Locale } from '@shared/i18n'

import { CALLS } from '../model/calls.const'
import type { ICallRecord } from '../types'

const MOCK_LATENCY_MS = 3000

export const fetchCalls = (locale: Locale, signal?: AbortSignal): Promise<readonly ICallRecord[]> => {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    const timer = setTimeout(() => resolve(CALLS[locale]), MOCK_LATENCY_MS)

    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
