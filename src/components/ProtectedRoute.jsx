// ============================================
// PROTECTED ROUTE COMPONENT
// ============================================
// Restricts access to certain pages to authenticated users only.
// If not authenticated, redirects to login with the intended page in state.

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    // User is not logged in – redirect to login, but save the current location
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;
  }

  // User is logged in – render the protected component
  return children;
};

export default ProtectedRoute;