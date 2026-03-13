// ============================================
// PUBLIC ROUTE COMPONENT
// ============================================
// Restricts access to public pages (login, signup) for authenticated users.
// If user is logged in, redirects to dashboard.

import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
const PublicRoute = ({ children }) => {
  const { user } = useAuth();

  if (user) {
    // User is already logged in – redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
