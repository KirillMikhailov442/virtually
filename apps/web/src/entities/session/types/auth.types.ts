export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IAuthTokens {
  accessToken: string;
  expiresIn: number;
}
