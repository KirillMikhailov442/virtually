import clsx from 'clsx'
import { IconButton, Menu, Portal } from '@chakra-ui/react'
import { MoreVertical } from 'lucide-react'
import { useTranslations } from '@shared/i18n'

import { useRowActionItems } from '../../hooks/use-row-action-items'
import s from './row-actions-menu.module.scss'

interface RowActionsMenuProps {
  callId: string
}

export const RowActionsMenu = ({ callId }: RowActionsMenuProps) => {
  const t = useTranslations()
  const items = useRowActionItems(callId)

  return (
    <Menu.Root positioning={{ placement: 'bottom-start', offset: { mainAxis: 4 } }}>
      <Menu.Trigger asChild>
        <IconButton aria-label={t.rowActionsLabel} size="xs" variant="ghost" color="app.muted">
          <MoreVertical size={16} />
        </IconButton>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content className={s.menu}>
            {items.map((item) => {
              const Icon = item.icon

              return (
                <Menu.Item key={item.id} value={item.id} className={s.menuItem} onClick={item.onSelect}>
                  <Icon size={14} strokeWidth={1.8} className={s.menuItemIcon} aria-hidden="true" />
                  {item.label}
                </Menu.Item>
              )
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}
