import { useLogin, useLogout, useLogoutAll } from '../api/auth.mutations';
import { sessionAtom } from '../model/session.atoms';
import type { ILoginRequest, ISession } from '../types';
import { useAtomValue } from 'jotai';

export interface IUseSessionResult {
  session: ISession;
  login: (request: ILoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  isPending: boolean;
  error: Error | null;
}

export const useSession = (): IUseSessionResult => {
  const session = useAtomValue(sessionAtom);
  const loginMutation = useLogin();
  const logoutMutation = useLogout();
  const logoutAllMutation = useLogoutAll();

  const login = async (request: ILoginRequest): Promise<void> => {
    await loginMutation.mutateAsync(request);
  };

  const logout = async (): Promise<void> => {
    await logoutMutation.mutateAsync();
  };

  const logoutAll = async (): Promise<void> => {
    await logoutAllMutation.mutateAsync();
  };

  return {
    session,
    login,
    logout,
    logoutAll,
    isPending: loginMutation.isPending || logoutMutation.isPending || logoutAllMutation.isPending,
    error: loginMutation.error ?? logoutMutation.error ?? logoutAllMutation.error,
  };
};
