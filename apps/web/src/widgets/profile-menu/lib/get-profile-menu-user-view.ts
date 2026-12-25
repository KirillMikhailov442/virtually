import type { IUserResponse } from '@entities/user';

export interface IProfileMenuUserView {
  fullName: string;
  initials: string;
  avatarUrl: string | null;
}

const getAvatarUrl = (avatarUrl: string): string | null => {
  if (avatarUrl === '') {
    return null;
  }

  return avatarUrl;
};

export const getProfileMenuUserView = (user: IUserResponse | null): IProfileMenuUserView => {
  if (user === null) {
    return { fullName: '', initials: '', avatarUrl: null };
  }

  return {
    fullName: `${user.name} ${user.surname}`.trim(),
    initials: `${user.name.charAt(0)}${user.surname.charAt(0)}`.toUpperCase(),
    avatarUrl: getAvatarUrl(user.avatarUrl),
  };
};
