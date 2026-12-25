import { currentUserAtom } from '../model/session.atoms';
import { useSetAtom } from 'jotai';

import type { IUpdateUserRequest, IUserResponse } from '@entities/user';
import { useUpdateMe } from '@entities/user';

export interface IUseUpdateProfileResult {
  updateProfile: (request: IUpdateUserRequest) => Promise<IUserResponse>;
  isPending: boolean;
}

export const useUpdateProfile = (): IUseUpdateProfileResult => {
  const setCurrentUser = useSetAtom(currentUserAtom);
  const { mutateAsync, isPending } = useUpdateMe();

  const updateProfile = async (request: IUpdateUserRequest): Promise<IUserResponse> => {
    const user = await mutateAsync(request);

    setCurrentUser(user);

    return user;
  };

  return { updateProfile, isPending };
};
