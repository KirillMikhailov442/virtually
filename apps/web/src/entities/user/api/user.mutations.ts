import type { IUpdateUserRequest } from '../types';
import { UserMutationKeys } from './user-keys.const';
import { resendEmailConfirmationFetch, updateMeFetch } from './user.api';
import { useMutation } from '@tanstack/react-query';

export const useResendEmailConfirmation = () => {
  return useMutation({
    mutationKey: [UserMutationKeys.ResendEmailConfirmation],
    mutationFn: () => resendEmailConfirmationFetch(),
  });
};

export const useUpdateMe = () => {
  return useMutation({
    mutationKey: [UserMutationKeys.UpdateMe],
    mutationFn: (request: IUpdateUserRequest) => updateMeFetch(request),
  });
};
