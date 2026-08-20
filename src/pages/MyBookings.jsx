import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getMyBookings, cancelBooking } from "../api/bookings";
import StatusBadge from "../components/StatusBadge";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getMyBookings();
      setBookings(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't load your bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      await cancelBooking(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't cancel this booking.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-4xl tracking-tight text-chalk md:text-5xl">
        My bookings
      </h1>

      {error && <p className="mt-4 text-sm text-stop">{error}</p>}

      {loading ? (
        <p className="mt-8 font-mono text-sm text-chalkdim">Loading...</p>
      ) : bookings.length === 0 ? (
        <p className="mt-8 font-mono text-sm text-chalkdim">
          No bookings yet — go find a spot.
        </p>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((b, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-line bg-concrete p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-chalk">
                    {b.parkingLot?.name}
                  </h3>
                  <p className="text-sm text-chalkdim">{b.parkingLot?.address}</p>
                  <p className="mt-1 font-mono text-xs text-chalkdim">
                    Slot {b.slot?.slotNumber} · {new Date(b.startTime).toLocaleString()} →{" "}
                    {new Date(b.endTime).toLocaleString()}
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex items-center gap-4 font-mono text-sm">
                  <span className="text-chalk">₹{b.amount}</span>
                  <span className="text-chalkdim">
                    Payment: <span className="text-chalk">{b.paymentStatus}</span>
                  </span>
                  {["pending", "confirmed"].includes(b.status) && b.otp && (
                    <span className="text-chalkdim">
                      Code: <span className="text-signal">{b.otp}</span>
                    </span>
                  )}
                </div>
                {["pending", "confirmed"].includes(b.status) && (
                  <button
                    onClick={() => handleCancel(b._id)}
                    disabled={cancellingId === b._id}
                    className="rounded-md border border-stop/50 px-3 py-1.5 text-xs font-semibold text-stop transition hover:bg-stop/10 disabled:opacity-50"
                  >
                    {cancellingId === b._id ? "Cancelling..." : "Cancel booking"}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
