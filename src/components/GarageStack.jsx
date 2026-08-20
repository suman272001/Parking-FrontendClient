import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// The signature visual: five parking-garage floor slabs stacked in real 3D
// space. As the hero scrolls past, they rotate from a bird's-eye stack down
// to a flat, straight-on row — like driving down through the levels of a
// garage. Floor labels are a genuine sequence (top to ground), so the
// numbering carries real information rather than decorating the section.
const FLOORS = [
  { label: "P4", available: 3, total: 40 },
  { label: "P3", available: 11, total: 40 },
  { label: "P2", available: 0, total: 40 },
  { label: "P1", available: 22, total: 40 },
  { label: "G", available: 8, total: 20 },
];

function Floor({ floor, index, progress }) {
  // Each floor gets its own slice of the scroll range so they settle in
  // sequence rather than all moving identically.
  const start = index * 0.08;
  const end = 0.55 + index * 0.06;

  const rotateX = useTransform(progress, [start, end], [58, 0]);
  const z = useTransform(progress, [start, end], [-40 * index, 0]);
  const y = useTransform(progress, [start, end], [index * -14, index * 2]);
  const opacity = useTransform(progress, [start, start + 0.12], [0, 1]);

  const pctFull = 1 - floor.available / floor.total;
  const statusColor =
    floor.available === 0 ? "text-stop" : floor.available < 6 ? "text-signal" : "text-go";

  return (
    <motion.div
      style={{ rotateX, z, y, opacity, transformStyle: "preserve-3d" }}
      className="relative"
    >
      <div className="flex items-center gap-4 rounded-lg border border-line bg-concrete/90 px-5 py-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm md:px-8 md:py-5">
        <span className="font-display text-3xl leading-none tracking-tight text-chalk md:text-4xl">
          {floor.label}
        </span>

        <div className="h-8 w-px bg-line" aria-hidden="true" />

        {/* bay markers give the slab texture — literal painted parking lines */}
        <div className="hidden flex-1 gap-1 sm:flex" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`h-6 flex-1 rounded-sm ${
                i / 12 < pctFull ? "bg-line" : "bg-signal/70"
              }`}
            />
          ))}
        </div>

        <div className="ml-auto flex flex-col items-end">
          <span className={`font-mono text-sm font-semibold ${statusColor}`}>
            {floor.available === 0 ? "FULL" : `${floor.available} OPEN`}
          </span>
          <span className="font-mono text-[11px] text-chalkdim">/{floor.total} bays</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function GarageStack() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-3xl px-6">
          <div className="perspective-1500">
            <div className="preserve-3d flex flex-col gap-4">
              {FLOORS.map((floor, i) => (
                <Floor key={floor.label} floor={floor} index={i} progress={scrollYProgress} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
