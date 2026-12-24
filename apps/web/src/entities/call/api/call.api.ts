import { formatCallDuration } from '../lib/format-call-duration';
import { CALLS } from '../model/calls.const';
import { CALL_LOBBIES, DEFAULT_LOBBY_ID } from '../model/lobbies.const';
import type { ICallCreateRequest, ICallLobby, ICallRecord } from '../types';

import type { Locale } from '@shared/i18n';

const MOCK_LATENCY_MS = 3000;

const waitFor = (signal?: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted === true) {
      reject(new DOMException('Aborted', 'AbortError'));

      return;
    }

    const timer = setTimeout(resolve, MOCK_LATENCY_MS);

    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });

export const callsFetch = async (locale: Locale, signal?: AbortSignal): Promise<readonly ICallRecord[]> => {
  await waitFor(signal);

  return CALLS[locale];
};

export const createCallFetch = async (request: ICallCreateRequest, locale: Locale): Promise<ICallRecord> => {
  await waitFor();

  const record: ICallRecord = {
    id: crypto.randomUUID(),
    name: request.name,
    dateIso: request.dateIso,
    from: request.from,
    to: request.to,
    durationLabel: formatCallDuration(request.from, request.to, locale),
    participants: [],
  };

  CALLS[locale].unshift(record);

  return record;
};

export const callLobbyFetch = async (callId: string, locale: Locale, signal?: AbortSignal): Promise<ICallLobby> => {
  await waitFor(signal);

  return CALL_LOBBIES[locale][callId] ?? CALL_LOBBIES[locale][DEFAULT_LOBBY_ID];
};
