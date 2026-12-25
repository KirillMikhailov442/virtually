import { getSessionIcon } from '../../lib/get-session-icon';
import s from './session-icon.module.scss';
import clsx from 'clsx';
import { Globe } from 'lucide-react';

interface SessionIconProps {
  browser: string | null;
  os: string | null;
}

export const SessionIcon = ({ browser, os }: SessionIconProps) => {
  const matched = getSessionIcon(browser, os);

  if (matched === null) {
    return (
      <span aria-hidden="true" className={s.icon}>
        <Globe size={24} strokeWidth={1.8} />
      </span>
    );
  }

  const Icon = matched.icon;

  return (
    <span aria-hidden="true" className={clsx(s.icon, s[matched.tone])}>
      <Icon fill="currentColor" height={28} width={28} />
    </span>
  );
};
