import { ApiErrorCode } from './api-error-code.enum';

const apiErrorCodes = new Set<string>(Object.values(ApiErrorCode));

export const isApiErrorCode = (value: unknown): value is ApiErrorCode =>
  typeof value === 'string' && apiErrorCodes.has(value);
