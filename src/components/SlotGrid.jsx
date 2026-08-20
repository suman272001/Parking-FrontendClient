import React from "react";
import { motion } from "framer-motion";

export default function SlotGrid({ slots, selectedSlot, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
      {slots.map((slot, i) => {
        const disabled = slot.status === "maintenance";
        const selected = selectedSlot?._id === slot._id;

        return (
          <motion.button
            key={slot._id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(slot)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02, duration: 0.25 }}
            whileHover={!disabled ? { y: -3 } : {}}
            className={`flex flex-col items-center justify-center rounded-lg border py-4 font-mono text-sm font-semibold transition-colors ${
              disabled
                ? "cursor-not-allowed border-line/50 bg-concrete2/40 text-chalkdim/40"
                : selected
                ? "border-signal bg-signal text-asphalt"
                : "border-line bg-concrete2 text-chalk hover:border-signal/60"
            }`}
          >
            {slot.slotNumber}
            <span className="mt-1 text-[10px] font-normal uppercase tracking-wide opacity-70">
              {disabled ? "closed" : slot.vehicleType}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
