"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import { LazyVideo } from "./LazyVideo";
import { properties } from "@/data/properties";

export function Hero() {
  const totalReviews = properties.reduce(
    (sum, p) => sum + (p.rating?.reviewCount ?? 0),
    0
  );
  const avgRating =
    properties.reduce(
      (sum, p) => sum + (p.rating?.overall ?? 0) * (p.rating?.reviewCount ?? 0),
      0
    ) / Math.max(totalReviews, 1);
  const heroPoster = properties[0]?.hero.poster;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.4, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-950"
      aria-label="Welcome to WP Ventures"
    >
      <motion.div className="absolute inset-0" style={{ scale }}>
        <LazyVideo
          src="https://cdn.pixabay.com/video/2020/02/18/32434-393817104_large.mp4"
          poster={heroPoster}
          posterAlt="Overlook Ridge, exterior at dusk"
          aspect="absolute inset-0 w-full h-full"
          rounded="rounded-none"
          autoPlay
          tapToPlayMobile={false}
          controlsOverlay={false}
          priority
        />
      </motion.div>

      <div className="absolute inset-0 veil-bottom" aria-hidden />
      <div className="absolute inset-0 veil-top" aria-hidden />
      <div className="absolute inset-0 grain pointer-events-none" aria-hidden />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex h-full flex-col justify-end pb-16 md:pb-24 container-edge"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="max-w-4xl"
        >
          <p className="eyebrow mb-6">Winter Park · Colorado</p>
          <h1 className="heading-serif text-display-xl text-balance text-bone">
            Two private residences,<br />
            <span className="italic text-steel-light">moments from the lift.</span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/#properties" className="btn-primary">
              View Properties
              <ArrowRight size={16} />
            </Link>
            <Link href="/#availability" className="btn-ghost">
              Check Availability
            </Link>
          </div>

          {totalReviews > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/15 bg-ink-950/40 px-4 py-2 backdrop-blur-md"
            >
              <span className="flex items-center gap-0.5 text-bone">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className="fill-bone text-bone"
                    strokeWidth={1}
                  />
                ))}
              </span>
              <span className="text-xs uppercase tracking-widest text-bone">
                {avgRating.toFixed(1)} · {totalReviews} verified reviews
              </span>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="absolute bottom-8 right-6 hidden md:flex flex-col items-center gap-3 text-steel-light/70"
        >
          <span className="text-[10px] uppercase tracking-ultra">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}
