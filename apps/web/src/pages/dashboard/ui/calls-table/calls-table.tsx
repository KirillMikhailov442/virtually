import clsx from 'clsx'
import { Avatar, AvatarGroup, Box } from '@chakra-ui/react'
import { useLocale, useTranslations } from '@shared/i18n'
import { formatCallDate, type ICallRecord } from '@entities/call'

import { RowActionsMenu } from '../row-actions-menu'
import s from './calls-table.module.scss'

const MAX_AVATARS = 4

const AVATAR_PALETTES = ['purple', 'orange', 'red', 'green', 'blue', 'teal', 'pink', 'cyan'] as const

interface CallsTableProps {
  calls: readonly ICallRecord[]
}

export const CallsTable = ({ calls }: CallsTableProps) => {
  const t = useTranslations()
  const { locale } = useLocale()

  return (
    <Box as="section" role="table" aria-label={t.historyLabel} className={s.table}>
      <div role="row" className={clsx(s.row, s.headRow)}>
        <span role="columnheader">{t.colName}</span>
        <span role="columnheader">{t.colDate}</span>
        <span role="columnheader">{t.colFrom}</span>
        <span role="columnheader">{t.colTo}</span>
        <span role="columnheader">{t.colDuration}</span>
        <span role="columnheader">{t.colParticipants}</span>
        <span role="columnheader">{t.rowActionsLabel}</span>
      </div>
      {calls.map((call) => (
        <div role="row" key={call.id} className={clsx(s.row, s.bodyRow)}>
          <b role="cell" className={s.name}>
            {call.name}
          </b>
          <span role="cell">{formatCallDate(call.dateIso, locale)}</span>
          <span role="cell">{call.from}</span>
          <span role="cell">{call.to}</span>
          <span role="cell" className={s.duration}>
            {call.durationLabel}
          </span>
          <span role="cell">
            <AvatarGroup gap="-8px">
              {call.participants.slice(0, MAX_AVATARS).map((name, index) => (
                <Avatar.Root
                  key={`${name}-${index}`}
                  size="sm"
                  colorPalette={AVATAR_PALETTES[index % AVATAR_PALETTES.length]}
                >
                  <Avatar.Fallback name={name} />
                </Avatar.Root>
              ))}
              {call.participants.length > MAX_AVATARS && (
                <Avatar.Root size="sm" colorPalette="gray">
                  <Avatar.Fallback>+{call.participants.length - MAX_AVATARS}</Avatar.Fallback>
                </Avatar.Root>
              )}
            </AvatarGroup>
          </span>
          <span role="cell" className={s.actions}>
            <RowActionsMenu callId={call.id} />
          </span>
        </div>
      ))}
    </Box>
  )
}
