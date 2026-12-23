import type { IApiErrorBody } from '../types';

export class ApiError extends Error {
  public readonly code: string;
  public readonly status?: number;

  constructor(body: IApiErrorBody, status?: number) {
    super(body.error.message ?? body.error.code);

    this.name = 'ApiError';
    this.code = body.error.code;
    this.status = status;
  }
}
