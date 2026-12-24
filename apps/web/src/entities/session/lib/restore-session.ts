import { refreshSessionFetch } from '../api/auth.api';
import { currentUserAtom, resetSessionAtom } from '../model/session.atoms';
import { getDefaultStore } from 'jotai';

import { clearAccessToken, setAccessToken } from '@shared/api';

import { meFetch } from '@entities/user';

let restorePromise: Promise<void> | null = null;

export const restoreSession = (): Promise<void> => {
  restorePromise ??= (async () => {
    const store = getDefaultStore();

    try {
      const tokens = await refreshSessionFetch();

      setAccessToken(tokens);

      const user = await meFetch();

      store.set(currentUserAtom, user);
    } catch {
      clearAccessToken();
      store.set(resetSessionAtom);
    }
  })();

  return restorePromise;
};
