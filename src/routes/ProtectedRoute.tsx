import { Navigate, Outlet } from 'react-router-dom';

const isAuthenticated = (): boolean => {
  const token =
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token');

  const refreshToken =
    localStorage.getItem('refresh_token') ||
    sessionStorage.getItem('refresh_token');

  // If user has a token or refresh token, consider them logged in.
  // Axios response interceptor will automatically perform silent refresh on 401.
  return Boolean(token || refreshToken);
};

export default function ProtectedRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

