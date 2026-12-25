import type { IUserResponse } from '@entities/user';

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  name: string;
  surname: string;
  email: string;
  password: string;
}

export interface IAuthTokens {
  accessToken: string;
  expiresIn: number;
}

export interface IRegisterResponse extends IAuthTokens {
  user: IUserResponse;
}
