import type { ICallCreateRequest } from '../types';
import { CALL_MUTATION_KEYS, CALL_QUERY_KEYS } from './call-keys.const';
import { createCall } from './call.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

export const useCreateCall = (locale: Locale) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: CALL_MUTATION_KEYS.create,
    mutationFn: (request: ICallCreateRequest) => createCall(request, locale),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CALL_QUERY_KEYS.all });
    },
  });
};
