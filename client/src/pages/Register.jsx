import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("citizen");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("Account created successfully");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="flex w-full max-w-4xl bg-slate-800 rounded-2xl overflow-hidden shadow-xl">

        {/* LEFT IMAGE / INFO PANEL */}
        <div className="hidden md:flex w-1/2 bg-emerald-600 p-10 flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Welcome to CivicFix
            </h1>
            <p className="text-emerald-100">
              Report issues, track progress, and help improve your city with ease.
            </p>
          </div>
          <p className="text-sm text-emerald-100">
            © 2025 CivicFix Platform
          </p>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="w-full md:w-1/2 p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Create Account
          </h2>

          <input
            className="w-full mb-3 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full mb-3 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full mb-3 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ROLE SELECTION */}
          <select
            className="w-full mb-5 p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="citizen">Citizen</option>
            <option value="authority">Authority</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={handleRegister}
            className="w-full bg-emerald-500 hover:bg-emerald-600 py-3 rounded-lg font-semibold transition"
          >
            Create Account
          </button>

          <p className="text-sm text-center mt-5 text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-400 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
