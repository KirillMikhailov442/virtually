import type { ITokenRefreshResponse } from '@virtually/http';
import { atom, getDefaultStore } from 'jotai';

const MS_PER_SECOND = 1000;

export const accessTokenAtom = atom<string | null>(null);
export const accessTokenExpiresAtAtom = atom<number | null>(null);

export const getAccessToken = (): string | null => getDefaultStore().get(accessTokenAtom);

export const setAccessToken = (tokens: ITokenRefreshResponse): void => {
  const store = getDefaultStore();

  store.set(accessTokenAtom, tokens.accessToken);
  store.set(accessTokenExpiresAtAtom, Date.now() + tokens.expiresIn * MS_PER_SECOND);
};

export const clearAccessToken = (): void => {
  const store = getDefaultStore();

  store.set(accessTokenAtom, null);
  store.set(accessTokenExpiresAtAtom, null);
};
