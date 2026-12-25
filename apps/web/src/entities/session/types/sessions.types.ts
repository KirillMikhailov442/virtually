export interface ISessionResponse {
  sessionId: string;
  userId: string;
  browser: string | null;
  os: string | null;
  deviceType: string | null;
  ip: string | null;
  createdAt: string;
  lastUsedAt: string;
  expiresAt: string;
  current: boolean;
}

export interface IPaginationMeta {
  page: number;
  pageSize: number;
  total: number;
}

export interface ISessionsPage {
  items: readonly ISessionResponse[];
  meta: IPaginationMeta;
}
