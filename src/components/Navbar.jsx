
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  HeartPulse,
  UserRound,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, loading, role } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Find Doctors", path: "/doctors" },
    ...(user && !loading
  ? role === "admin"
    ? [{ name: "Admin Dashboard", path: "/admin-dashboard" }]
    : role === "doctor"
    ? [{ name: "Doctor Dashboard", path: "/doctor-dashboard" }]
    : [{ name: "My Appointments", path: "/my-appointments" }]
  : []),
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      setMenuOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-base-100/95 backdrop-blur-md border-b border-base-300">
      <div className="navbar max-w-7xl mx-auto px-4 lg:px-8">
        {/* Logo */}
        <div className="navbar-start">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-content p-2 rounded-xl">
              <HeartPulse size={24} />
            </div>
            <span className="text-xl font-bold text-base-content">
              MediCare <span className="text-primary">Connect</span>
            </span>
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-8 font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop buttons */}
        <div className="navbar-end hidden lg:flex gap-2 items-center">
          {!loading && user ? (
            <>
              <div className="flex items-center gap-2 px-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <UserRound size={20} className="text-primary" />
                )}

                <span className="font-medium text-sm">
                  {user.displayName || user.email}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-ghost rounded-xl"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            !loading && (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary rounded-xl">
                  Get Started
                </Link>
              </>
            )
          )}
        </div>

        {/* Mobile menu button */}
        <div className="navbar-end lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-ghost btn-circle"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="lg:hidden border-t border-base-300 bg-base-100 p-4">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="block p-3 rounded-lg hover:bg-base-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {!loading && user ? (
              <>
                <li className="flex items-center gap-3 p-3">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="Profile"
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  ) : (
                    <UserRound size={20} className="text-primary" />
                  )}

                  <span className="font-medium">
                    {user.displayName || user.email}
                  </span>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    className="btn btn-ghost w-full justify-start"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </li>
              </>
            ) : (
              !loading && (
                <>
                  <li className="pt-2">
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="btn btn-outline w-full"
                    >
                      <UserRound size={18} />
                      Login
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="btn btn-primary w-full"
                    >
                      Get Started
                    </Link>
                  </li>
                </>
              )
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
