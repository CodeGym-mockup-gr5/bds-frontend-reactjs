import { Outlet, ScrollRestoration } from 'react-router-dom';
import AuthModals from '../features/auth/components/AuthModals';
import { AuthProvider } from '../features/auth/context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <ScrollRestoration />
      <Outlet />
      <AuthModals />
    </AuthProvider>
  );
}
