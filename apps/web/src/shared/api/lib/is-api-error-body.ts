import type { IApiErrorBody } from '../types';

export const isApiErrorBody = (data: unknown): data is IApiErrorBody => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const error = (data as Record<string, unknown>).error;

  return typeof error === 'object' && error !== null && typeof (error as Record<string, unknown>).code === 'string';
};
