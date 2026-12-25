import { UserMutationKeys } from './user-keys.const';
import { resendEmailConfirmationFetch } from './user.api';
import { useMutation } from '@tanstack/react-query';

export const useResendEmailConfirmation = () => {
  return useMutation({
    mutationKey: [UserMutationKeys.ResendEmailConfirmation],
    mutationFn: () => resendEmailConfirmationFetch(),
  });
};
