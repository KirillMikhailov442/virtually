import type { ISession } from '../types';
import { atom } from 'jotai';

import { accessTokenAtom } from '@shared/api';

import { RoleType } from '@entities/user';
import type { IUserResponse } from '@entities/user';

export const currentUserAtom = atom<IUserResponse | null>(null);

const currentRolesAtom = atom<readonly RoleType[]>((get) => {
  return get(currentUserAtom)?.roles ?? [];
});

const currentRoleAtom = atom<RoleType | null>((get) => {
  const roles = get(currentRolesAtom);

  if (roles.includes(RoleType.Admin)) {
    return RoleType.Admin;
  }

  if (roles.includes(RoleType.User)) {
    return RoleType.User;
  }

  if (roles.includes(RoleType.Guest)) {
    return RoleType.Guest;
  }

  return null;
});

export const sessionAtom = atom<ISession>((get) => {
  return {
    token: get(accessTokenAtom),
    user: get(currentUserAtom),
    role: get(currentRoleAtom),
    isAuthorized: get(accessTokenAtom) !== null && get(currentUserAtom) !== null,
  };
});

export const resetSessionAtom = atom(null, (_get, set) => {
  set(currentUserAtom, null);
});
