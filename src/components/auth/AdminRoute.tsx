import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { Loading } from '../ui/Loading';

export const AdminRoute = () => {
  const { session, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loading fullScreen size="lg" text="Authenticating..." />;
  }

  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = user?.user_metadata?.role;
  if (role !== 'admin' && role !== 'editor') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
