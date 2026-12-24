import type { IRoomParticipant } from '../types';

import { Locale } from '@shared/i18n';

import { USER } from '@entities/user';

const PILL_COLORS = ['#efb062', '#ff9486', '#8be269'] as const;

const SELF_COLOR = '#b0a7dc';

const DEFAULT_PARTICIPANT_COUNT = 4;

const RU_BASE_NAMES = ['Мелоди Онйеоча', 'Дарья Иванова', 'Борис Ким'] as const;
const EN_BASE_NAMES = ['Melody Onyeocha', 'Daria Ivanova', 'Boris Kim'] as const;

const FILLER_NAME: Record<Locale, (index: number) => string> = {
  [Locale.Ru]: (index) => `Участник ${index}`,
  [Locale.En]: (index) => `Participant ${index}`,
};

const toParticipants = (names: readonly string[]): readonly IRoomParticipant[] =>
  names.map((name, index) => ({
    name,
    color: PILL_COLORS[index] ?? SELF_COLOR,
  }));

const getBaseNames = (locale: Locale): readonly string[] => (locale === Locale.Ru ? RU_BASE_NAMES : EN_BASE_NAMES);

export const getRoomParticipants = (locale: Locale, count: number): readonly IRoomParticipant[] => {
  const self: IRoomParticipant = { name: USER[locale].name, color: SELF_COLOR };
  const base = toParticipants(getBaseNames(locale));
  const others = base.slice(0, Math.max(0, count - 1));
  const fillers = Array.from({ length: Math.max(0, count - 1 - base.length) }, (_, index) => ({
    name: FILLER_NAME[locale](base.length + index + 1),
    color: PILL_COLORS[index % PILL_COLORS.length] ?? SELF_COLOR,
  }));

  return [...others, ...fillers, self];
};

export { DEFAULT_PARTICIPANT_COUNT };
