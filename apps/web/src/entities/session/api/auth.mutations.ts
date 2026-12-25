import { currentUserAtom, resetSessionAtom } from '../model/session.atoms';
import type { ILoginRequest, IRegisterRequest } from '../types';
import { AuthMutationKeys } from './auth-keys.const';
import { loginFetch, logoutAllFetch, logoutFetch, registerFetch } from './auth.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';

import { clearAccessToken, getAccessToken, setAccessToken } from '@shared/api';

import { meFetch } from '@entities/user';

export const useLogin = () => {
  const setCurrentUser = useSetAtom(currentUserAtom);

  return useMutation({
    mutationKey: [AuthMutationKeys.Login],
    mutationFn: async (request: ILoginRequest) => {
      const tokens = await loginFetch(request);

      setAccessToken(tokens);

      try {
        return await meFetch();
      } catch (error) {
        clearAccessToken();

        throw error;
      }
    },
    onSuccess: (user) => {
      setCurrentUser(user);
    },
    onError: () => {
      if (getAccessToken() !== null) {
        return;
      }

      setCurrentUser(null);
    },
  });
};

export const useRegister = () => {
  const setCurrentUser = useSetAtom(currentUserAtom);

  return useMutation({
    mutationKey: [AuthMutationKeys.Register],
    mutationFn: async (request: IRegisterRequest) => {
      const response = await registerFetch(request);

      setAccessToken(response);

      return response.user;
    },
    onSuccess: (user) => {
      setCurrentUser(user);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const resetSession = useSetAtom(resetSessionAtom);

  return useMutation({
    mutationKey: [AuthMutationKeys.Logout],
    mutationFn: () => logoutFetch(),
    onSettled: () => {
      clearAccessToken();
      resetSession();
      queryClient.clear();
    },
  });
};

export const useLogoutAll = () => {
  const queryClient = useQueryClient();
  const resetSession = useSetAtom(resetSessionAtom);

  return useMutation({
    mutationKey: [AuthMutationKeys.LogoutAll],
    mutationFn: () => logoutAllFetch(),
    onSettled: () => {
      clearAccessToken();
      resetSession();
      queryClient.clear();
    },
  });
};
