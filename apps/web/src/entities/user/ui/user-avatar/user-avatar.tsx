import s from './user-avatar.module.scss';
import type { ReactNode } from 'react';

interface UserAvatarProps {
  avatarUrl: string | null;
  initials: string;
}

const resolveAvatarUrl = (avatarUrl: string | null): string | null => {
  if (avatarUrl === null || avatarUrl === '') {
    return null;
  }

  return avatarUrl;
};

export const UserAvatar = ({ avatarUrl, initials }: UserAvatarProps): ReactNode => {
  const resolvedAvatarUrl = resolveAvatarUrl(avatarUrl);

  if (resolvedAvatarUrl === null) {
    return initials;
  }

  return <img alt="" className={s.image} src={resolvedAvatarUrl} />;
};
