import { queryOptions } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

import { CALL_QUERY_KEYS, fetchCallLobby } from '@entities/call';

export const lobbyQueryOptions = (callId: string, locale: Locale) =>
  queryOptions({
    queryKey: CALL_QUERY_KEYS.lobby(callId, locale),
    queryFn: ({ signal }) => fetchCallLobby(callId, locale, signal),
  });
