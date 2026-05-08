import { Link, useMatchRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const matchRoute = useMatchRoute();
  const isLoginPage = matchRoute({ to: "/auth/login" });

  const handleLogout = () => {
    logout();
    navigate({ to: "/dashboard" });
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <div className="flex gap-6 text-lg font-medium">
        {user ? (
          <>
            {" "}
            <Link
              to="/protected/products"
              className="hover:text-yellow-400 transition"
            >
              Products
            </Link>{" "}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {isLoginPage ? (
              <Link
                to="/protected/dashboard"
                className="hover:text-yellow-400 transition"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/auth/login"
                className="hover:text-yellow-400 transition"
              >
                Login
              </Link>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
