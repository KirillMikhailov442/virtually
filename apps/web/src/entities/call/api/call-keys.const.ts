export const CALL_QUERY_KEYS = {
  all: ['calls'] as const,
  list: (locale: string) => [...CALL_QUERY_KEYS.all, 'list', locale] as const,
  lobby: (callId: string, locale: string) => [...CALL_QUERY_KEYS.all, 'lobby', callId, locale] as const,
} as const;

export const CALL_MUTATION_KEYS = {
  create: [...CALL_QUERY_KEYS.all, 'create'] as const,
} as const;
