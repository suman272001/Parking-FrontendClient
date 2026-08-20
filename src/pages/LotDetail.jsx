import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, IndianRupee, Clock } from "lucide-react";
import { getLotById } from "../api/parking";
import { createBooking, payForBooking } from "../api/bookings";
import { useAuth } from "../context/AuthContext";
import SlotGrid from "../components/SlotGrid";

export default function LotDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [lot, setLot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    const fetchLot = async () => {
      try {
        const res = await getLotById(id);
        setLot(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Couldn't load this parking lot.");
      } finally {
        setLoading(false);
      }
    };
    fetchLot();
  }, [id]);

  const estimatedCost = () => {
    if (!startTime || !endTime || !lot) return null;
    const hours = (new Date(endTime) - new Date(startTime)) / (1000 * 60 * 60);
    if (hours <= 0) return null;
    return Math.ceil(hours * lot.pricePerHour * 100) / 100;
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setError("");

    if (!user) {
      navigate("/login", { state: { from: `/lots/${id}` } });
      return;
    }
    if (!selectedSlot) {
      setError("Pick a slot first.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await createBooking({
        slotId: selectedSlot._id,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        vehicleNumber,
      });
      const booking = res.data.data;
      // Simulated payment step — swap for a real gateway redirect later
      const paid = await payForBooking(booking._id);
      setConfirmed(paid.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't complete the booking.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center font-mono text-sm text-chalkdim">
        Loading lot details...
      </div>
    );
  }

  if (error && !lot) {
    return <div className="mx-auto max-w-2xl px-6 py-16 text-center text-stop">{error}</div>;
  }

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-go/40 bg-go/10 p-8 text-center"
        >
          <h1 className="font-display text-4xl tracking-tight text-chalk">Spot confirmed</h1>
          <p className="mt-2 text-sm text-chalkdim">
            Show this code at check-in. It's also saved under My Bookings.
          </p>
          <p className="mt-6 font-mono text-4xl font-bold tracking-[0.3em] text-go">
            {confirmed.otp}
          </p>
          <button
            onClick={() => navigate("/bookings")}
            className="mt-8 rounded-md bg-signal px-6 py-2.5 font-bold text-asphalt transition hover:brightness-95"
          >
            Go to my bookings
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-4xl tracking-tight text-chalk md:text-5xl">
          {lot.name}
        </h1>
        <p className="mt-2 flex items-center gap-1 text-chalkdim">
          <MapPin className="h-4 w-4" /> {lot.address}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1 font-mono text-lg font-semibold text-chalk">
            <IndianRupee className="h-4 w-4 text-signal" />
            {lot.pricePerHour}
            <span className="text-xs font-normal text-chalkdim">/hr</span>
          </span>
          <span className="flex items-center gap-1 font-mono text-sm text-chalkdim">
            <Clock className="h-3.5 w-3.5" />
            {lot.timings?.open} – {lot.timings?.close}
          </span>
          {lot.amenities?.map((a) => (
            <span
              key={a}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-chalkdim"
            >
              {a}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <h2 className="mb-4 font-display text-2xl tracking-tight text-chalk">Pick a slot</h2>
          <SlotGrid slots={lot.slots || []} selectedSlot={selectedSlot} onSelect={setSelectedSlot} />
        </div>

        <form
          onSubmit={handleBook}
          className="h-fit rounded-xl border border-line bg-concrete p-6 md:col-span-2"
        >
          <h2 className="font-display text-2xl tracking-tight text-chalk">Book it</h2>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                Vehicle number
              </label>
              <input
                required
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="e.g. WB 02 AB 1234"
                className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                Start time
              </label>
              <input
                type="datetime-local"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                End time
              </label>
              <input
                type="datetime-local"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
              />
            </div>

            {estimatedCost() !== null && (
              <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-sm">
                <span className="text-chalkdim">Estimated total</span>
                <span className="text-lg font-bold text-chalk">₹{estimatedCost()}</span>
              </div>
            )}

            {error && <p className="text-sm text-stop">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-signal py-2.5 font-bold text-asphalt transition hover:brightness-95 disabled:opacity-60"
            >
              {submitting ? "Booking..." : "Confirm & pay"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
