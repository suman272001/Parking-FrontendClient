import React from "react";
import { Link } from "react-router-dom";
import { ParkingSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 bg-concrete/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <ParkingSquare className="h-5 w-5 text-signal" />
          <span className="font-display text-xl tracking-tight text-chalk">ParkWell</span>
        </div>
        <p className="font-mono text-xs text-chalkdim">
          Built with the MERN stack — for demo purposes only.
        </p>
        <div className="flex gap-6 text-sm text-chalkdim">
          <Link to="/search" className="hover:text-chalk">
            Find parking
          </Link>
          <Link to="/register" className="hover:text-chalk">
            List your lot
          </Link>
        </div>
      </div>
    </footer>
  );
}
