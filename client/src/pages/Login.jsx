import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 🔥 ROLE BASED REDIRECT
      const role = res.data.user.role;

      if (role === "citizen") navigate("/citizen");
      else if (role === "authority") navigate("/authority");
      else if (role === "admin") navigate("/admin");

    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="flex w-full max-w-4xl bg-slate-800 rounded-2xl overflow-hidden shadow-xl">

        {/* LEFT INFO PANEL */}
        <div className="hidden md:flex w-1/2 bg-emerald-600 p-10 flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Welcome Back
            </h1>
            <p className="text-emerald-100">
              Login to track issues, manage reports, and access your dashboard.
            </p>
          </div>
          <p className="text-sm text-emerald-100">
            © 2025 CivicFix Platform
          </p>
        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="w-full md:w-1/2 p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Login to Your Account
          </h2>

          <input
            className="w-full mb-4 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full mb-6 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-emerald-500 hover:bg-emerald-600 py-3 rounded-lg font-semibold transition"
          >
            Login
          </button>

          <p className="text-sm text-center mt-5 text-slate-400">
            Don’t have an account?{" "}
            <Link to="/register" className="text-emerald-400 hover:underline">
              Create Account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
