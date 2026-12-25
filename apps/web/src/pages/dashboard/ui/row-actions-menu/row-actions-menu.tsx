import { useRowActionItems } from '../../hooks/use-row-action-items';
import s from './row-actions-menu.module.scss';
import { IconButton, Menu, Portal } from '@chakra-ui/react';
import { MoreVertical } from 'lucide-react';

import { useTranslations } from '@shared/i18n';

import type { IRoomListItem } from '@entities/room';

interface RowActionsMenuProps {
  room: IRoomListItem;
}

export const RowActionsMenu = ({ room }: RowActionsMenuProps) => {
  const t = useTranslations();
  const items = useRowActionItems(room);

  return (
    <Menu.Root positioning={{ placement: 'bottom-start', offset: { mainAxis: 4 } }}>
      <Menu.Trigger asChild>
        <IconButton aria-label={t('rowActions.label')} color="app.muted" size="xs" variant="ghost">
          <MoreVertical size={16} />
        </IconButton>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content className={s.menu}>
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Menu.Item
                  key={item.id}
                  className={s.menuItem}
                  disabled={item.disabled}
                  onClick={item.onSelect}
                  value={item.id}
                >
                  <Icon aria-hidden="true" className={s.menuItemIcon} size={14} strokeWidth={1.8} />
                  {item.label}
                </Menu.Item>
              );
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
