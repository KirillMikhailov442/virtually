import { createAuthorizationHeaderInterceptor, rejectApiErrorResponse, toApiError } from './lib';
import { HttpStatus } from './model';
import type { ITokenRefreshResponse } from './types';
import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type CreateAxiosDefaults,
} from 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    requiresAuth?: boolean;
    tokenRefreshAttempted?: boolean;
  }
}

export type HttpClientConfig = CreateAxiosDefaults<unknown> & {
  baseURL: string;
  refreshPath?: string;
  getAccessToken?: () => string | null;
  onTokenRefreshed?: (tokens: ITokenRefreshResponse) => void;
  isSessionActive?: () => boolean;
  onSessionExpired?: () => void;
};

const NO_ACCESS_TOKEN = (): null => null;

export class HttpClient {
  public instance: AxiosInstance;

  private readonly config: HttpClientConfig;
  private refreshPromise: Promise<unknown> | null = null;

  constructor(config: HttpClientConfig) {
    this.config = config;

    this.instance = axios.create(config);
    this.instance.interceptors.request.use(
      createAuthorizationHeaderInterceptor(config.getAccessToken ?? NO_ACCESS_TOKEN),
    );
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
      requestConfig.requiresAuth === false ||
      requestConfig.tokenRefreshAttempted === true ||
      refreshPath === undefined ||
      this.config.isSessionActive?.() === false
    ) {
      throw toApiError(error);
    }

    try {
      await this.refreshOnce(refreshPath);
    } catch {
      this.config.onSessionExpired?.();

      throw toApiError(error);
    }

    return this.instance.request<unknown>({ ...requestConfig, tokenRefreshAttempted: true });
  }

  private refreshOnce(refreshPath: string): Promise<unknown> {
    this.refreshPromise ??= this.instance
      .post<ITokenRefreshResponse>(refreshPath, undefined, {
        requiresAuth: false,
        tokenRefreshAttempted: true,
      })
      .then((response) => {
        this.config.onTokenRefreshed?.(response.data);

        return response;
      })
      .finally(() => {
        this.refreshPromise = null;
      });

    return this.refreshPromise;
  }
}
