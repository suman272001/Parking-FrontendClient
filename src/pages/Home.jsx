import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, CalendarCheck, CarFront, ArrowRight } from "lucide-react";
import GarageStack from "../components/GarageStack";
import ParallaxGallery from "../components/ParallaxGallery";

// Simple count-up used for the digital-sign availability ticker
function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    let frame;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

const STEPS = [
  {
    n: "01",
    title: "Search your route",
    body: "Drop your destination and we surface every lot nearby, ranked by distance and price.",
    icon: Search,
  },
  {
    n: "02",
    title: "Reserve a bay",
    body: "Pick an exact slot and time window. It's held for you the moment you confirm.",
    icon: CalendarCheck,
  },
  {
    n: "03",
    title: "Drive straight in",
    body: "Show your check-in code at the barrier. No circling the block looking for space.",
    icon: CarFront,
  },
];

export default function Home() {
  const liveCount = useCountUp(1284);

  return (
    <div>
      {/* Hero + 3D garage floor stack */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-16 text-center md:pt-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-signal"
          >
            Live across {"" + 40}+ lots
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight text-chalk sm:text-6xl md:text-7xl"
          >
            Know your spot before you leave the house.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-base text-chalkdim md:text-lg"
          >
            Real-time availability, a slot with your name on it, and zero laps around the block.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              to="/search"
              className="flex items-center gap-2 rounded-md bg-signal px-6 py-3 font-bold text-asphalt transition hover:brightness-95"
            >
              Find parking near me <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/register"
              className="rounded-md border border-line px-6 py-3 font-semibold text-chalk transition hover:border-chalk"
            >
              List your lot
            </Link>
          </motion.div>

          <div className="mx-auto mt-10 flex max-w-xs items-center justify-center gap-2 rounded-md border border-line bg-concrete/60 px-4 py-2 font-mono text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-go" />
            <span className="text-chalk">{liveCount.toLocaleString()}</span>
            <span className="text-chalkdim">bays open right now</span>
          </div>
        </div>

        {/* Scroll-driven 3D garage floors — the signature visual */}
        <GarageStack />
      </section>

      <div className="hazard-rule" />

      {/* Parallax photo columns — images shift position at different speeds while scrolling */}
      <ParallaxGallery />

      <div className="hazard-rule" />

      {/* How it works — a genuine 3-step sequence */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl tracking-tight text-chalk md:text-5xl"
        >
          Three steps. No circling.
        </motion.h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 40, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              style={{ transformPerspective: 800 }}
              className="rounded-xl border border-line bg-concrete p-6"
            >
              <span className="font-mono text-sm text-signal">{step.n}</span>
              <step.icon className="mt-3 h-7 w-7 text-route" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-2xl tracking-tight text-chalk">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-chalkdim">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="hazard-rule" />

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl tracking-tight text-chalk md:text-5xl"
        >
          Your spot is waiting.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <Link
            to="/search"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-signal px-8 py-3 font-bold text-asphalt transition hover:brightness-95"
          >
            Start searching <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
