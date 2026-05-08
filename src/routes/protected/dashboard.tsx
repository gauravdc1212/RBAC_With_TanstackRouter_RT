import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "../../context/AuthContext";
import ProtectedRoute from "../../components/ProtectedRoute";

export const Route = createFileRoute("/protected/dashboard")({
  component: ()=>(
    <ProtectedRoute allowGuest>
      <RouteComponent/>
    </ProtectedRoute>
  ),
});

function RouteComponent() {
  const { user } = useAuth();

  return (
    <>
      {user ? (
        <>
          <h2>Welcome, {user?.username}</h2>
          <p>Role : {user?.role}</p>
        </>
      ) : (
        <>
          <h2>Welcome Guest User</h2>
          <p>You don't have any role</p>
        </>
      )}
    </>
  );
}
