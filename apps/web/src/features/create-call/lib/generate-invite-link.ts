const INVITE_DOMAIN = 'virtually.app';

const INVITE_CHARS = 'abcdefghijklmnopqrstuvwxyz';

const randomChunk = (length: number): string =>
  Array.from({ length }, () => INVITE_CHARS[Math.floor(Math.random() * INVITE_CHARS.length)]).join('');

export const generateInviteLink = (): string => {
  return `${INVITE_DOMAIN}/${randomChunk(3)}-${randomChunk(4)}-${randomChunk(3)}`;
};
