import type { ICallLobby } from '../types';

import { Locale } from '@shared/i18n';

const WEEKLY_SYNC = 'b1c2d3e4-f5a6-4b7c-8d9e-0a1b2c3d4e5f';

const RU_PARTICIPANTS = ['Дарья', 'Эмма', 'Борис'];
const EN_PARTICIPANTS = ['Daria', 'Emma', 'Boris'];

const WEEKLY_SYNC_LOBBY: Record<Locale, ICallLobby> = {
  [Locale.Ru]: {
    id: WEEKLY_SYNC,
    name: 'Еженедельный синк',
    dateIso: '2026-12-22',
    from: '11:00',
    to: '11:45',
    participants: RU_PARTICIPANTS.map((name) => ({ name })),
    inCallCount: 3,
    hasPassword: true,
  },
  [Locale.En]: {
    id: WEEKLY_SYNC,
    name: 'Weekly sync',
    dateIso: '2026-12-22',
    from: '11:00',
    to: '11:45',
    participants: EN_PARTICIPANTS.map((name) => ({ name })),
    inCallCount: 3,
    hasPassword: true,
  },
};

export const CALL_LOBBIES: Record<Locale, Record<string, ICallLobby>> = {
  [Locale.Ru]: { [WEEKLY_SYNC]: WEEKLY_SYNC_LOBBY[Locale.Ru] },
  [Locale.En]: { [WEEKLY_SYNC]: WEEKLY_SYNC_LOBBY[Locale.En] },
};

export const DEFAULT_LOBBY_ID = WEEKLY_SYNC;
