import { queryOptions } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

import { callLobbyFetch, callLobbyKeys } from '@entities/call';

export const lobbyQueryOptions = (callId: string, locale: Locale) =>
  queryOptions({
    queryKey: callLobbyKeys.byId(callId, locale),
    queryFn: ({ signal }) => callLobbyFetch(callId, locale, signal),
  });
