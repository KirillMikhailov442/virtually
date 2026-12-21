import { RouterProvider } from '@tanstack/react-router'

import { router } from './routing/router'

export const App = () => {
  return <RouterProvider router={router} />
}
