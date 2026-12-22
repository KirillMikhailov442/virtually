import type { ICallRecord } from '../types';
import { Locale } from '@shared/i18n';

const RU_NAMES = ['Аня', 'Борис', 'Вера', 'Глеб', 'Даша', 'Егор', 'Женя', 'Кирилл'];
const EN_NAMES = ['Alice', 'Ben', 'Clara', 'Dan', 'Emma', 'Felix', 'Grace', 'Henry'];

const names = (pool: readonly string[], offset: number, count: number) =>
  Array.from({ length: count }, (_, index) => pool[(offset + index) % pool.length]);

export const CALLS: Record<Locale, readonly ICallRecord[]> = {
  [Locale.Ru]: [
    {
      id: 'call-1',
      name: 'Планирование спринта',
      dateIso: '2026-12-21',
      from: '10:00',
      to: '10:45',
      durationLabel: '45 мин',
      participants: names(RU_NAMES, 0, 4),
    },
    {
      id: 'call-2',
      name: 'Ревью дизайна',
      dateIso: '2026-12-18',
      from: '15:30',
      to: '16:20',
      durationLabel: '50 мин',
      participants: names(RU_NAMES, 3, 3),
    },
    {
      id: 'call-3',
      name: 'Созвон с заказчиком',
      dateIso: '2026-12-17',
      from: '12:00',
      to: '13:00',
      durationLabel: '1 ч',
      participants: names(RU_NAMES, 1, 5),
    },
    {
      id: 'call-4',
      name: 'Синк фронтенда',
      dateIso: '2026-12-15',
      from: '11:00',
      to: '11:30',
      durationLabel: '30 мин',
      participants: names(RU_NAMES, 5, 4),
    },
    {
      id: 'call-5',
      name: 'Демо проекта',
      dateIso: '2026-12-11',
      from: '17:00',
      to: '18:15',
      durationLabel: '1 ч 15 мин',
      participants: names(RU_NAMES, 0, 8),
    },
    {
      id: 'call-6',
      name: 'Интервью',
      dateIso: '2026-12-09',
      from: '14:00',
      to: '14:40',
      durationLabel: '40 мин',
      participants: names(RU_NAMES, 2, 2),
    },
  ],
  [Locale.En]: [
    {
      id: 'call-7',
      name: 'Sprint planning',
      dateIso: '2026-12-21',
      from: '10:00',
      to: '10:45',
      durationLabel: '45 min',
      participants: names(EN_NAMES, 0, 4),
    },
    {
      id: 'call-8',
      name: 'Design review',
      dateIso: '2026-12-18',
      from: '15:30',
      to: '16:20',
      durationLabel: '50 min',
      participants: names(EN_NAMES, 3, 3),
    },
    {
      id: 'call-9',
      name: 'Client call',
      dateIso: '2026-12-17',
      from: '12:00',
      to: '13:00',
      durationLabel: '1 h',
      participants: names(EN_NAMES, 1, 5),
    },
    {
      id: 'call-10',
      name: 'Frontend sync',
      dateIso: '2026-12-15',
      from: '11:00',
      to: '11:30',
      durationLabel: '30 min',
      participants: names(EN_NAMES, 5, 4),
    },
    {
      id: 'call-11',
      name: 'Project demo',
      dateIso: '2026-12-11',
      from: '17:00',
      to: '18:15',
      durationLabel: '1 h 15 min',
      participants: names(EN_NAMES, 0, 8),
    },
    {
      id: 'call-12',
      name: 'Interview',
      dateIso: '2026-12-09',
      from: '14:00',
      to: '14:40',
      durationLabel: '40 min',
      participants: names(EN_NAMES, 2, 2),
    },
  ],
};
