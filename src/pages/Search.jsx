import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LocateFixed, SlidersHorizontal, Search as SearchIcon } from "lucide-react";
import { getNearbyLots, searchLots } from "../api/parking";
import LotCard from "../components/LotCard";

export default function Search() {
  const [mode, setMode] = useState("nearby"); // "nearby" | "area"
  const [coords, setCoords] = useState(null);
  const [radius, setRadius] = useState(5); // kilometers
  const [areaQuery, setAreaQuery] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);

  const useMyLocation = () => {
    setLocating(true);
    setError("");
    if (!navigator.geolocation) {
      setError("Geolocation isn't available in this browser.");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => {
        setError("Couldn't get your location. Enter coordinates manually below.");
        setLocating(false);
      }
    );
  };

  const commonFilters = () => ({
    vehicleType: vehicleType || undefined,
    minPrice: minPrice || undefined,
    maxPrice: maxPrice || undefined,
    availableOnly: availableOnly ? "true" : undefined,
  });

  const search = async (overrideCoords) => {
    setLoading(true);
    setError("");
    try {
      if (mode === "nearby") {
        const target = overrideCoords || coords;
        if (!target) {
          setLoading(false);
          return;
        }
        const res = await getNearbyLots({ lat: target.lat, lng: target.lng, radius, ...commonFilters() });
        setLots(res.data.data);
      } else {
        if (!areaQuery.trim()) {
          setLoading(false);
          return;
        }
        const res = await searchLots({ q: areaQuery, ...commonFilters() });
        setLots(res.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't load results.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === "nearby" && coords) search(coords);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coords]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl tracking-tight text-chalk md:text-5xl"
      >
        Find a spot near you
      </motion.h1>

      <div className="mt-6 flex gap-2">
        {[
          { key: "nearby", label: "Near me" },
          { key: "area", label: "By area / name" },
        ].map((m) => (
          <button
            key={m.key}
            onClick={() => setMode(m.key)}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
              mode === m.key ? "bg-signal text-asphalt" : "border border-line text-chalkdim"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3 rounded-xl border border-line bg-concrete p-5">
        {mode === "nearby" ? (
          <>
            <button
              onClick={useMyLocation}
              disabled={locating}
              className="flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-bold text-asphalt transition hover:brightness-95 disabled:opacity-60"
            >
              <LocateFixed className="h-4 w-4" />
              {locating ? "Locating..." : "Use my location"}
            </button>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={coords?.lat ?? ""}
                onChange={(e) => setCoords((c) => ({ ...(c || {}), lat: parseFloat(e.target.value) }))}
                className="w-32 rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={coords?.lng ?? ""}
                onChange={(e) => setCoords((c) => ({ ...(c || {}), lng: parseFloat(e.target.value) }))}
                className="w-32 rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
                Radius (km)
              </label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="w-24 rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
              />
            </div>
          </>
        ) : (
          <div className="flex-1">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Area, address, or lot name
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-chalkdim" />
              <input
                value={areaQuery}
                onChange={(e) => setAreaQuery(e.target.value)}
                placeholder="e.g. Park Street, Camac Street..."
                className="w-full rounded-md border border-line bg-concrete2 py-2.5 pl-9 pr-3 text-sm text-chalk outline-none focus:border-signal"
              />
            </div>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
            Vehicle
          </label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
          >
            <option value="">Any</option>
            <option value="car">Car</option>
            <option value="bike">Bike</option>
            <option value="truck">Truck</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
            Min ₹/hr
          </label>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-20 rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
            Max ₹/hr
          </label>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-20 rounded-md border border-line bg-concrete2 px-3 py-2 text-sm text-chalk outline-none focus:border-signal"
          />
        </div>
        <label className="flex items-center gap-2 pb-2.5 text-sm text-chalkdim">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className="h-4 w-4 accent-signal"
          />
          Available now only
        </label>

        <button
          onClick={() => search()}
          disabled={mode === "nearby" ? !coords : !areaQuery.trim()}
          className="ml-auto flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-chalk transition hover:border-chalk disabled:opacity-50"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Search
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-stop">{error}</p>}

      <div className="mt-8">
        {loading ? (
          <p className="font-mono text-sm text-chalkdim">Searching...</p>
        ) : lots.length === 0 ? (
          <p className="font-mono text-sm text-chalkdim">
            {mode === "nearby"
              ? coords
                ? "No lots found in this radius. Try widening it."
                : "Share your location to see nearby parking."
              : "Search an area or lot name to see results."}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lots.map((lot, i) => (
              <LotCard key={lot._id} lot={lot} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
