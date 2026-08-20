import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ParkingSquare, Menu, X, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";

const linkClass = ({ isActive }) =>
  `text-sm font-semibold tracking-wide transition-colors ${
    isActive ? "text-signal" : "text-chalkdim hover:text-chalk"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-asphalt/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <ParkingSquare className="h-6 w-6 text-signal" strokeWidth={2.5} />
          <span className="font-display text-2xl tracking-tight text-chalk">ParkWell</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/search" className={linkClass}>
            Find parking
          </NavLink>
          {user && (
            <NavLink to="/bookings" className={linkClass}>
              My bookings
            </NavLink>
          )}
          {user?.role === "owner" && (
            <NavLink to="/owner" className={linkClass}>
              Owner dashboard
            </NavLink>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <NotificationBell />
              <Link
                to="/profile"
                className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold text-chalkdim transition hover:text-chalk"
              >
                <UserCircle className="h-4 w-4" />
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-chalk transition hover:border-chalk"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-chalkdim transition hover:text-chalk"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-signal px-4 py-2 text-sm font-bold text-asphalt transition hover:brightness-95"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {user && <NotificationBell />}
          <button
            className="text-chalk"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-line/70 px-6 py-5 md:hidden">
          <NavLink to="/search" className={linkClass} onClick={() => setOpen(false)}>
            Find parking
          </NavLink>
          {user && (
            <NavLink to="/bookings" className={linkClass} onClick={() => setOpen(false)}>
              My bookings
            </NavLink>
          )}
          {user && (
            <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
              Profile
            </NavLink>
          )}
          {user?.role === "owner" && (
            <NavLink to="/owner" className={linkClass} onClick={() => setOpen(false)}>
              Owner dashboard
            </NavLink>
          )}
          <div className="mt-2 flex gap-3">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full rounded-md border border-line py-2 text-sm font-semibold"
              >
                Log out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-md border border-line py-2 text-center text-sm font-semibold"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-md bg-signal py-2 text-center text-sm font-bold text-asphalt"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
