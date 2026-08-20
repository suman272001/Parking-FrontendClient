import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-display text-8xl text-signal">404</span>
      <h1 className="mt-2 font-display text-3xl tracking-tight text-chalk">
        No bay found here.
      </h1>
      <p className="mt-2 text-sm text-chalkdim">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 rounded-md bg-signal px-6 py-2.5 font-bold text-asphalt transition hover:brightness-95"
      >
        Back home
      </Link>
    </div>
  );
}
