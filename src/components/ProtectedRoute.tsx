import { Navigate } from "@tanstack/react-router";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({
  children,
  permissions,
  allowGuest = false,
}: {
  children: React.ReactNode;
  permissions?: string[];
  allowGuest?: boolean;
}) => {
  const { user, hasPermission } = useAuth();

  // Allow guest if allowed
  if (allowGuest && !user) {
    return children;
  }

  // Redirect if not logged in
  if (!user) {
    return <Navigate to="/auth/login" />;
  }

  // Check permissions
  if (permissions && !permissions.every((p) => hasPermission(p))) {
    return <Navigate to="/auth/unauthorized" />;
  }

  // Allow access
  return children;
};

export default ProtectedRoute;
