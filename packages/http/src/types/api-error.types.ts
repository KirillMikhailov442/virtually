import type { ApiErrorCode } from '../model';

export interface IApiErrorDetail {
  field: string;
  code: string;
  message: string;
}

export interface IApiErrorBody {
  statusCode: number;
  code: ApiErrorCode;
  path: string;
  timestamp?: string;
  message: string;
  details?: IApiErrorDetail[] | null;
}
