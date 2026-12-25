import { mySessionsKeys, SessionsMutationKeys } from './sessions-keys.const';
import { revokeMySessionFetch } from './sessions.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useRevokeSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [SessionsMutationKeys.Revoke],
    mutationFn: (sessionId: string) => revokeMySessionFetch(sessionId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: mySessionsKeys.list() });
    },
  });
};
