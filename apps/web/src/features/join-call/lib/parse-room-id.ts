import { z } from 'zod';

const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

export const parseRoomId = (value: string): string | null => {
  const match = value.match(UUID_PATTERN);

  if (match === null) {
    return null;
  }

  const candidate = match[0].toLowerCase();

  return z.uuid().safeParse(candidate).success ? candidate : null;
};
