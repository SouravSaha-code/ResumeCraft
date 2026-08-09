import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-black text-white px-8 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          MyApp
        </Link>


        {/* Navigation */}
        <div className="flex gap-6 items-center">

          <Link
            to="/"
            className="hover:text-purple-400"
          >
            Home
          </Link>


          {token ? (
            <>
              <Link
                to="/dashboard"
                className="hover:text-purple-400"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-purple-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700"
              >
                Register
              </Link>
            </>
          )}

        </div>

      </div>

    </nav>
  );
}