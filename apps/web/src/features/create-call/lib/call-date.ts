import { DATE_PATTERN, MIN_CALL_DURATION_MS, TIME_PATTERN } from '../model/create-call.const';

const NOW_START_OFFSET_MS = 60_000;

const padTwo = (value: number): string => String(value).padStart(2, '0');

const formatDateValue = (date: Date): string =>
  `${date.getFullYear()}-${padTwo(date.getMonth() + 1)}-${padTwo(date.getDate())}`;

const formatTimeValue = (date: Date): string => `${padTwo(date.getHours())}:${padTwo(date.getMinutes())}`;

export const isCalendarDate = (iso: string): boolean => {
  if (!DATE_PATTERN.test(iso)) {
    return false;
  }

  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const parseLocalDateTime = (dateIso: string, time: string): Date | null => {
  if (!isCalendarDate(dateIso) || !TIME_PATTERN.test(time)) {
    return null;
  }

  const [year, month, day] = dateIso.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);

  return new Date(year, month - 1, day, hours, minutes);
};

export const isStartNotInPast = (dateIso: string, time: string): boolean => {
  const start = parseLocalDateTime(dateIso, time);

  return start === null || start.getTime() >= Date.now();
};

export const getScheduleDurationMs = (
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string,
): number | null => {
  const start = parseLocalDateTime(startDate, startTime);
  const end = parseLocalDateTime(endDate, endTime);

  if (start === null || end === null) {
    return null;
  }

  return end.getTime() - start.getTime();
};

export const toScheduledDateTime = (dateIso: string, time: string): string => {
  const date = parseLocalDateTime(dateIso, time);

  if (date === null) {
    throw new Error('Invalid scheduled date time');
  }

  return date.toISOString();
};

export const getNowSchedule = (): { startAt: string; endAt: string } => {
  const start = new Date(Date.now() + NOW_START_OFFSET_MS);
  const end = new Date(start.getTime() + MIN_CALL_DURATION_MS);

  return { startAt: start.toISOString(), endAt: end.toISOString() };
};

export const getDefaultSchedule = (): {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
} => {
  const start = new Date();
  start.setMinutes(0, 0, 0);
  start.setHours(start.getHours() + 1);

  const end = new Date(start.getTime() + MIN_CALL_DURATION_MS);

  return {
    startDate: formatDateValue(start),
    startTime: formatTimeValue(start),
    endDate: formatDateValue(end),
    endTime: formatTimeValue(end),
  };
};

export const formatToday = (): string => formatDateValue(new Date());
