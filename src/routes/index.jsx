import { lazy } from 'react';
import Layout from '../features/shared/layout/Layout';
import accountRoutes from './accountRoutes';
import customerRoutes from './customerRoutes';
import publicRoutes from './publicRoutes';
import RootLayout from './RootLayout';
import RouteSuspense from './RouteSuspense';
import staffRoutes from './staffRoutes';

const NotFoundPage = lazy(() => import('../features/shared/pages/NotFoundPage'));

const routes = [
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Layout />,
        children: [
          ...publicRoutes,
          ...customerRoutes,
          ...accountRoutes,
          {
            path: '*',
            element: (
              <RouteSuspense>
                <NotFoundPage />
              </RouteSuspense>
            ),
          },
        ],
      },
      ...staffRoutes,
    ],
  },
];

export default routes;
