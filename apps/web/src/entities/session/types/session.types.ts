import type { IUserResponse, RoleType } from '@entities/user';

export interface ISession {
  token: string | null;
  user: IUserResponse | null;
  role: RoleType | null;
  isAuthorized: boolean;
}
