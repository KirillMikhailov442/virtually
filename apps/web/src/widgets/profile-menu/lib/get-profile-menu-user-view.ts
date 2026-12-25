import type { IUserResponse } from '@entities/user';

export interface IProfileMenuUserView {
  fullName: string;
  initials: string;
}

export const getProfileMenuUserView = (user: IUserResponse | null): IProfileMenuUserView => {
  if (user === null) {
    return { fullName: '', initials: '' };
  }

  return {
    fullName: `${user.name} ${user.surname}`.trim(),
    initials: `${user.name.charAt(0)}${user.surname.charAt(0)}`.toUpperCase(),
  };
};
