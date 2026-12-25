import { getRoomUrl } from '../lib/get-room-url';
import type { IRowActionView } from '../types';
import { ExternalLink, Play, Share2, Square } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { toaster } from '@shared/ui';

import { RoomStatus, useEndRoom, useStartRoom } from '@entities/room';
import type { IRoomListItem } from '@entities/room';

export const useRowActionItems = (room: IRoomListItem): readonly IRowActionView[] => {
  const t = useTranslations();
  const startRoom = useStartRoom();
  const endRoom = useEndRoom();
  const roomUrl = getRoomUrl(room.slug);

  const share = (): void => {
    void navigator.clipboard.writeText(roomUrl).then(
      () => {
        toaster.create({ type: 'success', title: t('calls.linkCopied') });
      },
      () => {
        toaster.create({ type: 'error', title: t('calls.linkCopyFailed') });
      },
    );
  };

  const start = (): void => {
    startRoom.mutate(room.id, {
      onError: () => {
        toaster.create({ type: 'error', title: t('calls.startFailed') });
      },
    });
  };

  const end = (): void => {
    endRoom.mutate(room.id, {
      onError: () => {
        toaster.create({ type: 'error', title: t('calls.endFailed') });
      },
    });
  };

  const startItem: IRowActionView | null =
    room.status === RoomStatus.Open
      ? {
          id: 'start',
          label: t('rowActions.start'),
          icon: Play,
          disabled: startRoom.isPending,
          onSelect: start,
        }
      : null;

  const endItem: IRowActionView | null =
    room.status === RoomStatus.Started
      ? {
          id: 'end',
          label: t('rowActions.end'),
          icon: Square,
          disabled: endRoom.isPending,
          onSelect: end,
        }
      : null;

  const statusItems = [startItem, endItem].filter((item): item is IRowActionView => item !== null);

  return [
    {
      id: 'open',
      label: t('rowActions.goTo'),
      icon: ExternalLink,
      onSelect: () => {
        window.open(roomUrl, '_blank', 'noopener,noreferrer');
      },
    },
    {
      id: 'share',
      label: t('rowActions.share'),
      icon: Share2,
      onSelect: share,
    },
    ...statusItems,
  ];
};
