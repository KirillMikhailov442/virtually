import { RouterProvider } from '@tanstack/react-router';

import '@shared/i18n';
import './styles/index.scss';

import { router } from './routing/router';

export const App = () => {
  return <RouterProvider router={router} />;
};
