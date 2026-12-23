import { rejectApiErrorResponse } from './lib';
import { HttpStatus } from './model';
import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type CreateAxiosDefaults,
} from 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    tokenRefreshAttempted?: boolean;
  }
}

export type HttpClientConfig = CreateAxiosDefaults<unknown> & {
  baseURL: string;
  refreshPath?: string;
  isSessionActive?: () => boolean;
  onSessionExpired?: () => void;
};

export class HttpClient {
  public instance: AxiosInstance;

  private readonly config: HttpClientConfig;
  private refreshPromise: Promise<unknown> | null = null;

  constructor(config: HttpClientConfig) {
    this.config = config;

    this.instance = axios.create(config);
    this.instance.interceptors.response.use(rejectApiErrorResponse);
    this.instance.interceptors.response.use(undefined, this.handleResponseError.bind(this));
  }

  public get<T = unknown, D = unknown>(url: string, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<T, D>> {
    return this.instance.get<T, AxiosResponse<T, D>, D>(url, config);
  }

  public post<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<AxiosResponse<T, D>> {
    return this.instance.post<T, AxiosResponse<T, D>, D>(url, data, config);
  }

  public put<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<AxiosResponse<T, D>> {
    return this.instance.put<T, AxiosResponse<T, D>, D>(url, data, config);
  }

  public patch<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<AxiosResponse<T, D>> {
    return this.instance.patch<T, AxiosResponse<T, D>, D>(url, data, config);
  }

  public delete<T = unknown, D = unknown>(url: string, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<T, D>> {
    return this.instance.delete<T, AxiosResponse<T, D>, D>(url, config);
  }

  private async handleResponseError(error: AxiosError): Promise<AxiosResponse<unknown>> {
    const requestConfig = error.config;
    const { refreshPath } = this.config;

    if (
      error.response?.status !== HttpStatus.Unauthorized ||
      requestConfig === undefined ||
      requestConfig.tokenRefreshAttempted === true ||
      refreshPath === undefined ||
      this.config.isSessionActive?.() === false
    ) {
      throw error;
    }

    try {
      await this.refreshOnce(refreshPath);
    } catch {
      this.config.onSessionExpired?.();

      throw error;
    }

    return this.instance.request<unknown>({ ...requestConfig, tokenRefreshAttempted: true });
  }

  private refreshOnce(refreshPath: string): Promise<unknown> {
    this.refreshPromise ??= this.instance.get(refreshPath, { tokenRefreshAttempted: true }).finally(() => {
      this.refreshPromise = null;
    });

    return this.refreshPromise;
  }
}
