import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { getMyLots, createLot } from "../api/parking";
import { getOwnerBookings, checkInBooking, checkOutBooking } from "../api/bookings";
import StatusBadge from "../components/StatusBadge";

const emptyForm = {
  name: "",
  address: "",
  latitude: "",
  longitude: "",
  totalSlots: 10,
  pricePerHour: 30,
};

export default function OwnerDashboard() {
  const [tab, setTab] = useState("lots");
  const [lots, setLots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [otpInputs, setOtpInputs] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [lotsRes, bookingsRes] = await Promise.all([getMyLots(), getOwnerBookings()]);
      setLots(lotsRes.data.data);
      setBookings(bookingsRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't load your dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreateLot = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createLot({
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        totalSlots: parseInt(form.totalSlots, 10),
        pricePerHour: parseFloat(form.pricePerHour),
      });
      setForm(emptyForm);
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create the lot.");
    }
  };

  const handleCheckIn = async (id) => {
    try {
      await checkInBooking(id, otpInputs[id] || "");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Check-in failed — verify the code.");
    }
  };

  const handleCheckOut = async (id) => {
    try {
      await checkOutBooking(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't check out this booking.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl tracking-tight text-chalk md:text-5xl">
          Owner dashboard
        </h1>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-bold text-asphalt transition hover:brightness-95"
        >
          <Plus className="h-4 w-4" /> New lot
        </button>
      </div>

      <div className="mt-6 flex gap-2 border-b border-line">
        {["lots", "bookings"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-semibold capitalize transition ${
              tab === t ? "border-b-2 border-signal text-chalk" : "text-chalkdim"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 text-sm text-stop">{error}</p>}

      {showForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          onSubmit={handleCreateLot}
          className="mt-6 grid gap-4 rounded-xl border border-line bg-concrete p-6 sm:grid-cols-2"
        >
          <input
            required
            placeholder="Lot name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal sm:col-span-2"
          />
          <input
            required
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal sm:col-span-2"
          />
          <input
            required
            type="number"
            step="any"
            placeholder="Latitude"
            value={form.latitude}
            onChange={(e) => setForm({ ...form, latitude: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
          />
          <input
            required
            type="number"
            step="any"
            placeholder="Longitude"
            value={form.longitude}
            onChange={(e) => setForm({ ...form, longitude: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
          />
          <input
            required
            type="number"
            min="1"
            placeholder="Total slots"
            value={form.totalSlots}
            onChange={(e) => setForm({ ...form, totalSlots: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
          />
          <input
            required
            type="number"
            min="0"
            placeholder="Price per hour"
            value={form.pricePerHour}
            onChange={(e) => setForm({ ...form, pricePerHour: e.target.value })}
            className="rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
          />
          <button
            type="submit"
            className="rounded-md bg-signal py-2.5 font-bold text-asphalt transition hover:brightness-95 sm:col-span-2"
          >
            Create lot
          </button>
        </motion.form>
      )}

      {loading ? (
        <p className="mt-8 font-mono text-sm text-chalkdim">Loading...</p>
      ) : tab === "lots" ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {lots.length === 0 ? (
            <p className="font-mono text-sm text-chalkdim">No lots yet — add your first one.</p>
          ) : (
            lots.map((lot) => (
              <div key={lot._id} className="rounded-xl border border-line bg-concrete p-5">
                <h3 className="font-display text-2xl tracking-tight text-chalk">{lot.name}</h3>
                <p className="text-sm text-chalkdim">{lot.address}</p>
                <div className="mt-3 flex justify-between font-mono text-sm">
                  <span className="text-chalk">₹{lot.pricePerHour}/hr</span>
                  <span className="text-chalkdim">{lot.totalSlots} slots</span>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.length === 0 ? (
            <p className="font-mono text-sm text-chalkdim">No bookings yet.</p>
          ) : (
            bookings.map((b) => (
              <div key={b._id} className="rounded-xl border border-line bg-concrete p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl tracking-tight text-chalk">
                      {b.parkingLot?.name} · Slot {b.slot?.slotNumber}
                    </h3>
                    <p className="font-mono text-xs text-chalkdim">
                      {b.user?.name} · {b.user?.phone || b.user?.email}
                    </p>
                    <p className="font-mono text-xs text-chalkdim">
                      {new Date(b.startTime).toLocaleString()} →{" "}
                      {new Date(b.endTime).toLocaleString()}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                  {b.status === "confirmed" && (
                    <>
                      <input
                        placeholder="Enter OTP"
                        value={otpInputs[b._id] || ""}
                        onChange={(e) =>
                          setOtpInputs({ ...otpInputs, [b._id]: e.target.value })
                        }
                        className="w-32 rounded-md border border-line bg-concrete2 px-3 py-1.5 font-mono text-sm text-chalk outline-none focus:border-signal"
                      />
                      <button
                        onClick={() => handleCheckIn(b._id)}
                        className="rounded-md bg-go/15 px-3 py-1.5 text-xs font-semibold text-go transition hover:bg-go/25"
                      >
                        Check in
                      </button>
                    </>
                  )}
                  {b.status === "active" && (
                    <button
                      onClick={() => handleCheckOut(b._id)}
                      className="rounded-md bg-route/15 px-3 py-1.5 text-xs font-semibold text-route transition hover:bg-route/25"
                    >
                      Check out
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
