import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md items-center px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full rounded-xl border border-line bg-concrete p-8"
      >
        <h1 className="font-display text-4xl tracking-tight text-chalk">Create your account</h1>
        <p className="mt-2 text-sm text-chalkdim">Book spots, or list a lot you manage.</p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-md border border-line bg-concrete2 p-1">
          {["user", "owner"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm({ ...form, role: r })}
              className={`rounded py-2 text-sm font-semibold capitalize transition ${
                form.role === r ? "bg-signal text-asphalt" : "text-chalkdim hover:text-chalk"
              }`}
            >
              {r === "user" ? "Driver" : "Lot owner"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Full name
            </label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Phone
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>

          {error && <p className="text-sm text-stop">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-signal py-2.5 font-bold text-asphalt transition hover:brightness-95 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-chalkdim">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-route hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
