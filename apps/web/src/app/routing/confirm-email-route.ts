import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';
import { ApiError, ApiErrorCode } from '@virtually/http';
import { getDefaultStore } from 'jotai';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { currentUserAtom } from '@entities/session';
import { confirmEmailFetch } from '@entities/user';

import { ConfirmEmailPage, confirmEmailSearchSchema } from '@pages/confirm-email';
import type { IConfirmEmailResult } from '@pages/confirm-email';

export const confirmEmailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.ConfirmEmail,
  validateSearch: (search) => confirmEmailSearchSchema.parse(search),
  loaderDeps: ({ search }) => ({ token: search.token }),
  loader: async ({ deps: { token } }): Promise<IConfirmEmailResult> => {
    if (token === undefined || token.trim() === '') {
      return { kind: 'invalid' };
    }

    try {
      const response = await confirmEmailFetch({ token });
      const store = getDefaultStore();
      const currentUser = store.get(currentUserAtom);

      if (currentUser !== null && !currentUser.isConfirmedEmail) {
        store.set(currentUserAtom, { ...currentUser, isConfirmedEmail: true });
      }

      return { kind: response.status };
    } catch (error) {
      if (error instanceof ApiError && error.code === ApiErrorCode.InvalidEmailConfirmationToken) {
        return { kind: 'invalid' };
      }

      return { kind: 'error' };
    }
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: ConfirmEmailPage,
});
