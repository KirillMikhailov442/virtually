import { RouterProvider } from '@tanstack/react-router';

import '@shared/i18n';
import './styles/index.scss';

import { router } from './routing/router';

import { Toaster } from '@shared/ui';

import { useSessionBootstrap } from '@entities/session';

export const App = () => {
  useSessionBootstrap();

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
};
