import type { IApiErrorBody, IApiErrorDetail } from '../types';

export class ApiError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly path: string;
  public readonly details: readonly IApiErrorDetail[] | null;

  constructor(body: IApiErrorBody) {
    super(body.message);

    this.name = 'ApiError';
    this.code = body.code;
    this.statusCode = body.statusCode;
    this.path = body.path;
    this.details = body.details ?? null;
  }
}
