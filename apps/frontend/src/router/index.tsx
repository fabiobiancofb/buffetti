import { sentryCreateBrowserRouter } from '@config/sentry.ts';
import { useMemo } from 'react';
import { RouterProvider } from 'react-router';

import routes from './routes';

export default function Router() {
  const router = useMemo(() => sentryCreateBrowserRouter(routes), []);
  return <RouterProvider router={router} />;
}
