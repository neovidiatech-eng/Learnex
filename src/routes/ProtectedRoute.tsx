import { Navigate, Outlet } from 'react-router-dom';

const isAuthenticated = (): boolean => {
  const token =
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token');

  const refreshToken =
    localStorage.getItem('refresh_token') ||
    sessionStorage.getItem('refresh_token');

  return Boolean(token || refreshToken);
};

export default function ProtectedRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

