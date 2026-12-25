import s from './profile-menu.module.scss';
import type { ReactNode } from 'react';

interface IProfileAvatarProps {
  avatarUrl: string | null;
  initials: string;
}

export const ProfileAvatar = ({ avatarUrl, initials }: IProfileAvatarProps): ReactNode => {
  if (avatarUrl === null) {
    return initials;
  }

  return <img alt="" className={s.avatarImage} src={avatarUrl} />;
};
