import type { RoleType } from '../model/role-type.const';

export interface IUser {
  name: string;
  email: string;
}

export interface IUserResponse {
  id: string;
  name: string;
  surname: string;
  email: string;
  avatarUrl: string;
  isConfirmedEmail: boolean;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
  roles: readonly RoleType[];
}

export interface IUpdateUserRequest {
  name?: string | null;
  surname?: string | null;
  email?: string | null;
  password?: string | null;
}

export type ConfirmEmailStatus = 'confirmed' | 'already_confirmed';

export interface IConfirmEmailRequest {
  token: string;
}

export interface IConfirmEmailResponse {
  status: ConfirmEmailStatus;
}
