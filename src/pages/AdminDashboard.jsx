import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Users, ParkingSquare, CalendarCheck, IndianRupee, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getAllUsers, deleteUserAdmin, getAllLotsAdmin, getAllBookingsAdmin, getReports } from "../api/admin";
import StatusBadge from "../components/StatusBadge";

const TABS = ["Overview", "Users", "Lots", "Bookings"];

function StatCard({ icon: Icon, label, value, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{ transformPerspective: 800 }}
      className="rounded-xl border border-line bg-concrete p-5"
    >
      <Icon className="h-5 w-5 text-route" />
      <p className="mt-3 font-display text-4xl tracking-tight text-chalk">{value}</p>
      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-chalkdim">{label}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("Overview");
  const [reports, setReports] = useState(null);
  const [users, setUsers] = useState([]);
  const [lots, setLots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [r, u, l, b] = await Promise.all([
        getReports(),
        getAllUsers(),
        getAllLotsAdmin(),
        getAllBookingsAdmin(),
      ]);
      setReports(r.data.data);
      setUsers(u.data.data);
      setLots(l.data.data);
      setBookings(b.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't load admin data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDeleteUser = async (id) => {
    try {
      await deleteUserAdmin(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't remove this user.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-asphalt">
      {/* Separate admin header — intentionally not the public Navbar */}
      <header className="border-b border-route/30 bg-concrete">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-route" />
            <span className="font-display text-xl tracking-tight text-chalk">ParkWell Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-chalkdim">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-chalk transition hover:border-chalk"
            >
              <LogOut className="h-3.5 w-3.5" /> Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex gap-2 border-b border-line">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-semibold transition ${
                tab === t ? "border-b-2 border-route text-chalk" : "text-chalkdim"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 text-sm text-stop">{error}</p>}

        {loading ? (
          <p className="mt-8 font-mono text-sm text-chalkdim">Loading admin data...</p>
        ) : tab === "Overview" && reports ? (
          <div className="mt-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard icon={Users} label="Drivers" value={reports.totalUsers} index={0} />
              <StatCard icon={Users} label="Lot owners" value={reports.totalOwners} index={1} />
              <StatCard icon={ParkingSquare} label="Parking lots" value={reports.totalLots} index={2} />
              <StatCard icon={CalendarCheck} label="Total bookings" value={reports.totalBookings} index={3} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 rounded-xl border border-line bg-concrete p-6"
            >
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-signal" />
                <span className="font-display text-3xl tracking-tight text-chalk">
                  {reports.totalRevenue.toLocaleString()}
                </span>
                <span className="text-sm text-chalkdim">total revenue (paid bookings)</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {Object.entries(reports.bookingsByStatus).map(([status, count]) => (
                  <div key={status} className="rounded-lg border border-line bg-concrete2 p-3 text-center">
                    <p className="font-mono text-xl font-bold text-chalk">{count}</p>
                    <StatusBadge status={status} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        ) : tab === "Users" ? (
          <div className="mt-8 space-y-3">
            {users.map((u, i) => (
              <motion.div
                key={u._id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 10) * 0.03 }}
                className="flex items-center justify-between rounded-lg border border-line bg-concrete p-4"
              >
                <div>
                  <p className="font-semibold text-chalk">{u.name}</p>
                  <p className="font-mono text-xs text-chalkdim">{u.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] capitalize text-chalkdim">
                    {u.role}
                  </span>
                  {u.role !== "admin" && (
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="rounded-md border border-stop/50 px-2.5 py-1 text-xs font-semibold text-stop transition hover:bg-stop/10"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : tab === "Lots" ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {lots.map((lot, i) => (
              <motion.div
                key={lot._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05 }}
                className="rounded-xl border border-line bg-concrete p-5"
              >
                <h3 className="font-display text-xl tracking-tight text-chalk">{lot.name}</h3>
                <p className="text-sm text-chalkdim">{lot.address}</p>
                <p className="mt-2 font-mono text-xs text-chalkdim">
                  Owner: {lot.owner?.name} ({lot.owner?.email})
                </p>
                <div className="mt-3 flex justify-between font-mono text-sm">
                  <span className="text-chalk">₹{lot.pricePerHour}/hr</span>
                  <span className="text-chalkdim">{lot.totalSlots} slots</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-3">
            {bookings.map((b, i) => (
              <motion.div
                key={b._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 10) * 0.03 }}
                className="flex items-center justify-between rounded-lg border border-line bg-concrete p-4"
              >
                <div>
                  <p className="font-semibold text-chalk">
                    {b.parkingLot?.name} · Slot {b.slot?.slotNumber}
                  </p>
                  <p className="font-mono text-xs text-chalkdim">
                    {b.user?.name} · {new Date(b.startTime).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
