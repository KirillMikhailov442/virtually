export enum CallQueryKeys {
  List = 'calls:list',
  Lobby = 'calls:lobby',
}

export enum CallMutationKeys {
  Create = 'calls:create',
}

export const callListKeys = {
  byLocale: (locale: string) => [CallQueryKeys.List, locale] as const,
};

export const callLobbyKeys = {
  byId: (callId: string, locale: string) => [CallQueryKeys.Lobby, callId, locale] as const,
};
