export interface IApiErrorDetail {
  code: string;
  message?: string;
}

export interface IApiErrorBody {
  error: IApiErrorDetail;
}
