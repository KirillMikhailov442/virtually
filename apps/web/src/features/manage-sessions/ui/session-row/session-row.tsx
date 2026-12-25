import { useSessionSignOut } from '../../hooks/use-session-sign-out';
import { formatSessionDate } from '../../lib/format-session-date';
import { getSessionTitle } from '../../lib/get-session-title';
import { SessionIcon } from '../session-icon';
import s from './session-row.module.scss';
import { LoaderCircle } from 'lucide-react';

import { useLocale, useTranslations } from '@shared/i18n';

import type { ISessionResponse } from '@entities/session';

interface SessionRowProps {
  session: ISessionResponse;
}

export const SessionRow = ({ session }: SessionRowProps) => {
  const t = useTranslations();
  const { locale } = useLocale();
  const { signOut, isPending } = useSessionSignOut(session);
  const title = getSessionTitle(session, t);
  const createdAt = formatSessionDate(session.createdAt, locale);
  const lastUsedAt = formatSessionDate(session.lastUsedAt, locale);

  return (
    <li className={s.row}>
      <SessionIcon browser={session.browser} os={session.os} />
      <div className={s.info}>
        <div className={s.titleRow}>
          <span className={s.title}>{title}</span>
          {session.current && <span className={s.currentBadge}>{t('sessions.current')}</span>}
        </div>
        <span className={s.meta}>{t('sessions.firstSignIn', { date: createdAt })}</span>
        <span className={s.meta}>{t('sessions.lastActive', { date: lastUsedAt })}</span>
      </div>
      {!session.current && (
        <button
          aria-busy={isPending}
          className={s.signOutButton}
          disabled={isPending}
          onClick={() => {
            void signOut();
          }}
          type="button"
        >
          {isPending && <LoaderCircle aria-hidden="true" className={s.spinner} size={16} strokeWidth={2} />}
          <span>{t('sessions.signOut')}</span>
        </button>
      )}
    </li>
  );
};
