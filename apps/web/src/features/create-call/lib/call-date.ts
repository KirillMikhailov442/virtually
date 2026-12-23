import { DATE_PATTERN } from '../model/create-call.const';

const toTime = (iso: string): number => {
  const [year, month, day] = iso.split('-').map(Number);

  return new Date(year, month - 1, day).getTime();
};

export const isCalendarDate = (iso: string): boolean => {
  if (!DATE_PATTERN.test(iso)) {
    return false;
  }

  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const isNotBeforeToday = (iso: string): boolean => {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();

  return toTime(iso) >= startOfToday;
};

export const formatToday = (): string => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');

  return `${today.getFullYear()}-${month}-${day}`;
};
