import { RoutePath } from './route-path.const';

export const AppRoute = {
  Dashboard: RoutePath.Dashboard,
  SignUp: RoutePath.SignUp,
  SignIn: RoutePath.SignIn,
  CheckEmail: RoutePath.CheckEmail,
  Lobby: RoutePath.Lobby,
  Rooms: RoutePath.Rooms,
} as const;
