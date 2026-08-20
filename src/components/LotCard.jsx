import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MapPin, IndianRupee } from "lucide-react";

export default function LotCard({ lot, index = 0 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const distanceKm = lot.distance ? (lot.distance / 1000).toFixed(1) : null;
  const availableSlots = lot.availableCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative rounded-xl border border-line bg-concrete p-5"
      >
        <div
          style={{ transform: "translateZ(30px)" }}
          className="flex items-start justify-between gap-3"
        >
          <div>
            <h3 className="font-display text-2xl leading-tight tracking-tight text-chalk">
              {lot.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-chalkdim">
              <MapPin className="h-3.5 w-3.5" />
              {lot.address}
              {distanceKm && <span className="font-mono text-xs">· {distanceKm} km</span>}
            </p>
          </div>
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] font-semibold text-chalkdim">
            {lot.vehicleTypesSupported?.join(" / ") || "car"}
          </span>
        </div>

        <div
          style={{ transform: "translateZ(20px)" }}
          className="mt-4 flex items-center justify-between border-t border-line pt-4"
        >
          <div className="flex items-center gap-1 font-mono text-lg font-semibold text-chalk">
            <IndianRupee className="h-4 w-4 text-signal" />
            {lot.pricePerHour}
            <span className="text-xs font-normal text-chalkdim">/hr</span>
          </div>
          {typeof availableSlots === "number" && (
            <span
              className={`font-mono text-xs font-semibold ${
                availableSlots === 0 ? "text-stop" : "text-go"
              }`}
            >
              {availableSlots === 0 ? "FULL" : `${availableSlots} open`}
            </span>
          )}
        </div>

        <Link
          to={`/lots/${lot._id}`}
          style={{ transform: "translateZ(40px)" }}
          className="mt-4 block rounded-md bg-signal py-2 text-center text-sm font-bold text-asphalt transition group-hover:brightness-95"
        >
          View & book
        </Link>
      </motion.div>
    </motion.div>
  );
}
