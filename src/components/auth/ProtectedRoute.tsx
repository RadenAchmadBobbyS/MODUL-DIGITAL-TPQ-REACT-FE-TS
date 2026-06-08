import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface ProtectedRouteProps {
  allowedRole?: 'santri' | 'guru';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRole }) => {
  const { isLoggedIn, role } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    // If user has a role but tries to access the wrong route,
    // send them to their respective dashboard
    const redirectPath = role === 'guru' ? '/guru/dashboard' : '/';
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};
