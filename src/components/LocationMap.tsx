"use client";

import { motion } from "framer-motion";
import {
  Mountain,
  Snowflake,
  TreePine,
  Footprints,
  Car,
  Plane,
} from "lucide-react";

const points = [
  { id: "overlook", x: 30, y: 28, label: "Overlook Ridge" },
  { id: "summit", x: 42, y: 22, label: "Summit Haus" },
  { id: "resort", x: 64, y: 58, label: "Winter Park Resort" },
  { id: "mary-jane", x: 72, y: 38, label: "Mary Jane Base" },
  { id: "downtown", x: 22, y: 70, label: "Downtown Winter Park" },
  { id: "forest", x: 12, y: 14, label: "Arapahoe National Forest" },
];

const proximities = [
  {
    icon: Snowflake,
    primary: "2 min",
    label: "drive to Winter Park Resort",
    detail: "On the resort shuttle route",
  },
  {
    icon: TreePine,
    primary: "Direct",
    label: "Arapahoe National Forest",
    detail: "Backyard access from Overlook Ridge",
  },
  {
    icon: Footprints,
    primary: "2 min",
    label: "walk to free shuttle stop",
    detail: "Service to base village all day",
  },
  {
    icon: Car,
    primary: "5 min",
    label: "to downtown Winter Park",
    detail: "Hideaway Park & dining",
  },
  {
    icon: Mountain,
    primary: "1.5 mi",
    label: "to Mary Jane base",
    detail: "Continental Divide views",
  },
  {
    icon: Plane,
    primary: "67 mi",
    label: "from Denver International",
    detail: "Private transfers on request",
  },
];

export function LocationMap() {
  return (
    <section
      id="location"
      aria-label="Location"
      className="relative bg-ink-950 py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="container-edge">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 md:grid-cols-12 mb-16"
        >
          <div className="md:col-span-4">
            <p className="eyebrow">Location</p>
            <div className="mt-4 hairline" />
          </div>
          <div className="md:col-span-8">
            <h2 className="heading-serif text-display text-balance text-bone">
              Anchored in Lakota Northwoods.
            </h2>
            <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
              Both residences sit moments from the lift, with Arapahoe National
              Forest at the back door and downtown Winter Park just five
              minutes down the mountain.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 card overflow-hidden">
            <StylizedMap />
          </div>

          <ul className="grid grid-cols-1 gap-4 lg:col-span-1">
            {proximities.slice(0, 4).map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.li
                  key={p.label}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="card p-6 flex items-start gap-4"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
                    <Icon size={16} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-serif text-2xl text-bone leading-none">
                      {p.primary}
                    </p>
                    <p className="mt-2 text-sm text-bone leading-tight">
                      {p.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-300/80 leading-tight">
                      {p.detail}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Secondary proximity row */}
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 lg:gap-4 xl:grid-cols-4">
          {proximities.slice(4).map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.08 }}
                className="card p-5 flex items-start gap-3"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
                  <Icon size={14} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-serif text-xl text-bone leading-none">
                    {p.primary}
                  </p>
                  <p className="mt-1.5 text-xs text-bone leading-tight">
                    {p.label}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function StylizedMap() {
  return (
    <div className="relative aspect-[4/3] md:aspect-[16/9] w-full bg-[radial-gradient(ellipse_at_top,_rgba(167,186,210,0.08),_transparent_60%)]">
      <svg
        viewBox="0 0 100 75"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="terrain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121826" />
            <stop offset="100%" stopColor="#0B1018" />
          </linearGradient>
          <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
            <path
              d="M 4 0 L 0 0 0 4"
              fill="none"
              stroke="rgba(167,186,210,0.04)"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="75" fill="url(#terrain)" />
        <rect width="100" height="75" fill="url(#grid)" />

        {/* Topographic contour lines (representing the ridge) */}
        {[18, 24, 30, 36, 42, 48, 54, 60].map((r, i) => (
          <ellipse
            key={i}
            cx="55"
            cy="40"
            rx={r}
            ry={r * 0.55}
            fill="none"
            stroke="rgba(167,186,210,0.07)"
            strokeWidth="0.18"
          />
        ))}

        {/* Forest boundary (Arapahoe National Forest, top-left) */}
        <path
          d="M 0 0 Q 12 8 18 22 T 28 35"
          fill="none"
          stroke="rgba(34,197,94,0.18)"
          strokeWidth="0.4"
          strokeDasharray="0.4 0.4"
        />

        {/* Ridgeline */}
        <path
          d="M 0 55 Q 18 38 30 45 T 60 30 T 100 38"
          fill="none"
          stroke="rgba(167,186,210,0.18)"
          strokeWidth="0.3"
        />

        {/* Roads */}
        <path
          d="M 0 65 Q 30 60 50 55 T 100 50"
          fill="none"
          stroke="rgba(167,186,210,0.25)"
          strokeWidth="0.4"
          strokeDasharray="0.8 0.6"
        />

        {/* Ski runs */}
        <path
          d="M 64 58 L 70 38"
          fill="none"
          stroke="rgba(167,186,210,0.4)"
          strokeWidth="0.35"
        />
        <path
          d="M 64 58 L 60 35"
          fill="none"
          stroke="rgba(167,186,210,0.35)"
          strokeWidth="0.35"
        />
        <path
          d="M 64 58 L 75 42"
          fill="none"
          stroke="rgba(167,186,210,0.25)"
          strokeWidth="0.3"
        />

        {/* Shuttle route hint */}
        <path
          d="M 32 30 Q 48 50 64 58"
          fill="none"
          stroke="rgba(167,186,210,0.3)"
          strokeWidth="0.25"
          strokeDasharray="0.3 0.6"
        />
      </svg>

      {/* Pins */}
      {points.map((p, i) => {
        const isProperty = p.id === "overlook" || p.id === "summit";
        const isForest = p.id === "forest";
        return (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="absolute"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <span
                className={`block h-2.5 w-2.5 rounded-full ring-4 ${
                  isProperty
                    ? "bg-bone ring-bone/20"
                    : isForest
                    ? "bg-emerald-300/80 ring-emerald-300/15"
                    : "bg-steel-light ring-steel-light/20"
                }`}
              />
              {isProperty && (
                <span
                  className="absolute -inset-2 rounded-full ring-1 ring-bone/40 animate-ping"
                  aria-hidden
                />
              )}
              <span
                className={`absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-widest ${
                  isProperty
                    ? "text-bone"
                    : isForest
                    ? "text-emerald-200/80"
                    : "text-steel-light/80"
                }`}
              >
                {p.label}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Compass */}
      <div className="absolute bottom-5 right-5 h-12 w-12 rounded-full border border-white/10 bg-ink-950/40 backdrop-blur-md flex items-center justify-center">
        <div className="font-serif text-[10px] uppercase tracking-widest text-steel-light flex flex-col items-center leading-none">
          <span>N</span>
          <span className="my-0.5 h-3 w-px bg-bone" />
          <span className="opacity-50">S</span>
        </div>
      </div>

      {/* Coordinates */}
      <div className="absolute left-5 top-5 text-[10px] uppercase tracking-widest text-steel-light/70 leading-tight">
        <p>39.8868°N</p>
        <p>105.7625°W</p>
        <p className="mt-2 text-steel-light/50">Lakota Northwoods</p>
      </div>
    </div>
  );
}
