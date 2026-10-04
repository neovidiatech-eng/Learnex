import { Navigate, Outlet } from 'react-router-dom';

const isAuthenticated = (): boolean => {
  const token =
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token');

  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      // Token expired → clean up
      localStorage.removeItem('access_token');
      sessionStorage.removeItem('access_token');
      return false;
    }
    return true;
  } catch {
    // Malformed token → reject
    return false;
  }
};

export default function ProtectedRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
