import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Three image columns move at different vertical speeds and slightly
// different depths as the section scrolls past — the classic parallax
// "photos shift position while you scroll" effect, done with real 3D
// translateZ so nearer columns move faster and feel closer to the camera.
const COLUMNS = [
  {
    speed: 120,
    z: 60,
    images: [
      "https://picsum.photos/id/1071/500/650",
      "https://picsum.photos/id/1076/500/650",
    ],
  },
  {
    speed: -160,
    z: 0,
    images: [
      "https://picsum.photos/id/1051/500/700",
      "https://picsum.photos/id/1060/500/700",
    ],
  },
  {
    speed: 90,
    z: 60,
    images: [
      "https://picsum.photos/id/1040/500/650",
      "https://picsum.photos/id/1074/500/650",
    ],
  },
];

function Column({ col, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [col.speed, -col.speed]);

  return (
    <div ref={ref} className="flex flex-1 flex-col gap-6">
      <motion.div
        style={{ y, translateZ: col.z }}
        className="flex flex-col gap-6"
      >
        {col.images.map((src, i) => (
          <div
            key={src}
            className={`overflow-hidden rounded-xl border border-line ${
              index === 1 ? "aspect-[5/7]" : "aspect-[5/6]"
            }`}
          >
            <img
              src={src}
              alt="City parking"
              loading="lazy"
              className="h-full w-full object-cover grayscale-[30%] transition duration-500 hover:grayscale-0"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ParallaxGallery() {
  return (
    <section className="mx-auto max-w-6xl overflow-hidden px-6 py-20 md:py-28">
      <div className="perspective-1500">
        <div className="preserve-3d flex flex-col items-start gap-8 md:flex-row">
          <div className="md:sticky md:top-32 md:w-72 md:shrink-0">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal">
              Where you'll park
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-chalk md:text-5xl">
              Real lots. Real cities. Real spots.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-chalkdim">
              From rooftop decks to underground bays — every listing on ParkWell is verified by
              its owner before it goes live.
            </p>
          </div>

          <div className="flex flex-1 gap-6">
            {COLUMNS.map((col, i) => (
              <Column key={i} col={col} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
