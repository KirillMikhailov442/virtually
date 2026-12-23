const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const parseTimeToMinutes = (time: string): number => {
  if (!TIME_PATTERN.test(time)) {
    return Number.NaN;
  }

  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
};
