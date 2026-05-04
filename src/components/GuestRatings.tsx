"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink, Quote } from "lucide-react";
import type { GuestRating, Testimonial } from "@/data/properties";

const labels: { key: keyof GuestRating["breakdown"]; label: string }[] = [
  { key: "cleanliness", label: "Cleanliness" },
  { key: "accuracy", label: "Accuracy" },
  { key: "checkin", label: "Check-in" },
  { key: "communication", label: "Communication" },
  { key: "location", label: "Location" },
  { key: "value", label: "Value" },
];

export function GuestRatings({
  rating,
  testimonials = [],
  propertyName,
}: {
  rating: GuestRating;
  testimonials?: Testimonial[];
  propertyName: string;
}) {
  return (
    <section
      aria-label="Guest ratings and feedback"
      className="bg-ink-950 py-24 md:py-32 border-y border-white/5"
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
            <p className="eyebrow">Guest Reviews</p>
            <div className="mt-4 hairline" />
          </div>
          <div className="md:col-span-8">
            <h2 className="heading-serif text-display text-balance text-bone">
              <span className="italic text-steel-light">{rating.overall.toFixed(1)}</span>{" "}
              from every guest, every stay.
            </h2>
            <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
              {propertyName} is rated{" "}
              <span className="text-bone">
                {rating.overall.toFixed(1)} out of 5
              </span>{" "}
              across{" "}
              <span className="text-bone">{rating.reviewCount} verified guest reviews</span>{" "}
              , with {rating.fiveStarPercent}% of stays earning 5 stars.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Headline rating */}
          <div className="lg:col-span-4 card p-8 md:p-10 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center gap-1 text-bone">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-bone text-bone"
                    strokeWidth={1}
                  />
                ))}
              </div>
              <p className="mt-6 font-serif text-display-lg text-bone leading-none">
                {rating.overall.toFixed(1)}
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Verified across {rating.reviewCount} guest reviews
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-3 py-1.5 self-start">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
                <span className="text-xs uppercase tracking-widest text-emerald-200/90">
                  {rating.fiveStarPercent}% five-star stays
                </span>
              </div>
              {rating.airbnbUrl && (
                <a
                  href={rating.airbnbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link self-start"
                >
                  Read all reviews
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>

          {/* Sub-rating bars */}
          <div className="lg:col-span-8 card p-8 md:p-10">
            <p className="eyebrow mb-6">Guest sub-ratings</p>
            <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {labels.map((l, i) => {
                const value = rating.breakdown[l.key];
                const percent = (value / 5) * 100;
                return (
                  <motion.li
                    key={l.key}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <span className="text-sm text-bone">{l.label}</span>
                      <span className="font-serif text-lg text-bone tabular-nums">
                        {value.toFixed(1)}
                      </span>
                    </div>
                    <div className="h-px w-full bg-white/10 relative overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                        className="absolute inset-y-0 left-0 bg-bone"
                      />
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Testimonials (rendered only when guest quotes have been added) */}
        {testimonials.length > 0 && (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="card p-8 flex flex-col gap-6"
              >
                <Quote size={20} className="text-steel-light/60" />
                <blockquote className="font-serif text-xl text-bone leading-snug text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="mt-auto flex items-center justify-between text-xs uppercase tracking-widest text-steel-light/80">
                  <span>{t.attribution}</span>
                  {t.source && (
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px]">
                      {t.source}
                    </span>
                  )}
                </footer>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
