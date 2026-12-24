import type { IApiErrorBody } from '../types';

export const isApiErrorBody = (data: unknown): data is IApiErrorBody => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const body = data as Record<string, unknown>;

  return typeof body.statusCode === 'number' && typeof body.code === 'string' && typeof body.message === 'string';
};
