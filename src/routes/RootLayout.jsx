import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import AuthModals from '../features/auth/components/AuthModals';
import { AuthProvider } from '../features/auth/context/AuthContext';
import { PageLoadingFallback } from './RouteSuspense';

export default function RootLayout() {
  return (
    <AuthProvider>
      <ScrollRestoration />
      <Suspense fallback={<PageLoadingFallback />}>
        <Outlet />
      </Suspense>
      <AuthModals />
    </AuthProvider>
  );
}
