import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-[#f3ede7] border-b border-[#dccfc2]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-xl font-semibold tracking-tight text-[#4b3a2a]"
        >
          Civic<span className="text-[#8b6a4f]">Fix</span>
        </Link>

        {/* CENTER NAV LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5a4634]">
          <Link to="/" className="hover:text-[#2f241b]">Home</Link>

          {!user && (
            <>
              <Link to="/login" className="hover:text-[#2f241b]">Login</Link>
              <Link to="/register" className="hover:text-[#2f241b]">Register</Link>
            </>
          )}

          {user?.role === "citizen" && (
            <>
              <Link to="/citizen" className="hover:text-[#2f241b]">Dashboard</Link>
              <Link to="/report" className="hover:text-[#2f241b]">Report Issue</Link>
            </>
          )}

          {user?.role === "authority" && (
            <Link to="/authority" className="hover:text-[#2f241b]">
              Authority
            </Link>
          )}

          {user?.role === "admin" && (
            <>
              <Link to="/admin" className="hover:text-[#2f241b]">Admin</Link>
              <Link to="/analytics" className="hover:text-[#2f241b]">Analytics</Link>
            </>
          )}
        </div>

        {/* RIGHT ACTION */}
        <div className="flex items-center gap-3">
          {!user ? (
            <Link
              to="/register"
              className="bg-[#7a5c44] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#6a4e39] transition"
            >
              Get Started
            </Link>
          ) : (
            <button
              onClick={logout}
              className="border border-[#bfa48c] text-[#6b4f3b] px-4 py-2 rounded-lg text-sm hover:bg-[#ebe0d4] transition"
            >
              Logout
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
