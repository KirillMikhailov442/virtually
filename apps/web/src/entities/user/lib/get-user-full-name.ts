import type { IUserResponse } from '../types';

export const getUserFullName = (user: IUserResponse | null): string => {
  if (user === null) {
    return '';
  }

  return `${user.name} ${user.surname}`.trim();
};
