import { RowActionsMenu } from '../row-actions-menu';
import s from './calls-table.module.scss';
import { Avatar, AvatarGroup, Box } from '@chakra-ui/react';
import clsx from 'clsx';

import { useLocale, useTranslations } from '@shared/i18n';

import { formatCallDate, type ICallRecord } from '@entities/call';

const MAX_AVATARS = 4;

const AVATAR_PALETTES = ['purple', 'orange', 'red', 'green', 'blue', 'teal', 'pink', 'cyan'] as const;

interface CallsTableProps {
  calls: readonly ICallRecord[];
}

export const CallsTable = ({ calls }: CallsTableProps) => {
  const t = useTranslations();
  const { locale } = useLocale();

  return (
    <Box aria-label={t('calls.history')} as="section" className={s.table} role="table">
      <div className={clsx(s.row, s.headRow)} role="row">
        <span role="columnheader">{t('calls.table.name')}</span>
        <span role="columnheader">{t('calls.table.date')}</span>
        <span role="columnheader">{t('calls.table.from')}</span>
        <span role="columnheader">{t('calls.table.to')}</span>
        <span role="columnheader">{t('calls.table.duration')}</span>
        <span role="columnheader">{t('calls.table.participants')}</span>
        <span role="columnheader">{t('rowActions.label')}</span>
      </div>
      {calls.map((call) => (
        <div key={call.id} className={clsx(s.row, s.bodyRow)} role="row">
          <b className={s.name} role="cell">
            {call.name}
          </b>
          <span role="cell">{formatCallDate(call.dateIso, locale)}</span>
          <span role="cell">{call.from}</span>
          <span role="cell">{call.to}</span>
          <span className={s.duration} role="cell">
            {call.durationLabel}
          </span>
          <span role="cell">
            <AvatarGroup gap="-8px">
              {call.participants.slice(0, MAX_AVATARS).map((name, index) => (
                <Avatar.Root key={name} colorPalette={AVATAR_PALETTES[index % AVATAR_PALETTES.length]} size="sm">
                  <Avatar.Fallback name={name} />
                </Avatar.Root>
              ))}
              {call.participants.length > MAX_AVATARS && (
                <Avatar.Root colorPalette="gray" size="sm">
                  <Avatar.Fallback>+{call.participants.length - MAX_AVATARS}</Avatar.Fallback>
                </Avatar.Root>
              )}
            </AvatarGroup>
          </span>
          <span className={s.actions} role="cell">
            <RowActionsMenu callId={call.id} />
          </span>
        </div>
      ))}
    </Box>
  );
};
