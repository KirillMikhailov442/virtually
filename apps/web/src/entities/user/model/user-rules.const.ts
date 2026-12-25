export const MAX_NAME_LENGTH = 50;
export const MAX_EMAIL_LENGTH = 254;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;
export const EMAIL_CONFIRMATION_RESEND_COOLDOWN_MS = 60_000;

export const NAME_PATTERN = /^[\p{L}][\p{L}\s-]*$/u;
export const PASSWORD_LETTER_PATTERN = /\p{L}/u;
export const PASSWORD_DIGIT_PATTERN = /\d/;
