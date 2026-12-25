export enum SessionsQueryKeys {
  My = 'sessions:my',
}

export enum SessionsMutationKeys {
  Revoke = 'sessions:revoke',
}

export const mySessionsKeys = {
  list: () => [SessionsQueryKeys.My] as const,
};
