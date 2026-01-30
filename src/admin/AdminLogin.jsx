import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../utils/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password required");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      if (data.token) {
        localStorage.setItem("admin_token", data.token);
      }
      localStorage.setItem("admin_logged_in", "true");

      navigate("/admin/dashboard");
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/40 to-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-3xl shadow-2xl border border-slate-100 p-8">
        <div className="mb-6 text-center">
          <div className="flex items-center justify-center gap-0 mt-2 mb-0">
            <img
              src="/assets/images/logo_1.png"
              alt="Tamil Andhathi"
              className="w-24 h-24 object-contain -ml-12"
            />
            <img
              src="/assets/images/t_a_text.png"
              alt="Tamil Andhathi Text"
              className="w-56 h-auto object-contain -ml-8"
            />
          </div>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-slate-600">Email</label>
            <input
              type="email"
              placeholder="admin@gmail.com"
              className="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-slate-600">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <p className="text-slate-500 text-sm text-center pt-2">
            Sign in to manage donations
          </p>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white py-2.5 rounded-xl font-semibold disabled:opacity-60 shadow-lg shadow-slate-900/20 transition"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
