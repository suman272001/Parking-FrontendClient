import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Deliberately NOT part of the public site chrome (no Navbar/Footer, no
// "sign up" link) — this is a separate restricted-access entry point that
// happens to hit the same /auth/login endpoint, then verifies the role.
export default function AdminLogin() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      if (data.role !== "admin") {
        logout();
        setError("This account doesn't have admin access.");
        return;
      }
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-asphalt px-6">
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(47,111,237,0.15), transparent 45%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm rounded-xl border border-route/30 bg-concrete p-8"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-route" />
          <span className="font-display text-2xl tracking-tight text-chalk">ParkWell Admin</span>
        </div>
        <p className="mt-2 text-sm text-chalkdim">Restricted access — platform operators only.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Admin email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-route"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Password
            </label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-route"
            />
          </div>

          {error && <p className="text-sm text-stop">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-route py-2.5 font-bold text-chalk transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Enter admin portal"}
          </button>
        </form>

        <p className="mt-6 text-center font-mono text-[11px] text-chalkdim/70">
          Admin accounts are provisioned manually and cannot self-register.
        </p>
      </motion.div>
    </div>
  );
}
