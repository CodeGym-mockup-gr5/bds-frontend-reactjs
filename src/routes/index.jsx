import Layout from '../features/shared/layout/Layout';
import NotFoundPage from '../features/shared/pages/NotFoundPage';
import accountRoutes from './accountRoutes';
import customerRoutes from './customerRoutes';
import publicRoutes from './publicRoutes';
import RootLayout from './RootLayout';
import staffRoutes from './staffRoutes';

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
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      ...staffRoutes,
    ],
  },
];

export default routes;
