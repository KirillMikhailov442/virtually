import type { ICallCreateRequest } from '../types';
import { CallMutationKeys, CallQueryKeys } from './call-keys.const';
import { createCallFetch } from './call.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

export const useCreateCall = (locale: Locale) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [CallMutationKeys.Create],
    mutationFn: (request: ICallCreateRequest) => createCallFetch(request, locale),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [CallQueryKeys.List] });
      void queryClient.invalidateQueries({ queryKey: [CallQueryKeys.Lobby] });
    },
  });
};
