"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { LazyVideo } from "./LazyVideo";
import { properties } from "@/data/properties";
import { formatCurrency } from "@/lib/utils";

export function PropertyShowcase() {
  return (
    <section
      id="properties"
      className="relative bg-ink-950 py-24 md:py-32 lg:py-40"
      aria-label="Featured properties"
    >
      <div className="container-edge">
        <SectionHeader
          eyebrow="The Properties"
          title="Two residences. One ridgeline."
          description="Each home is a curated experience, designed, staffed, and stocked to dissolve the distance between arrival and ease."
        />

        <div className="mt-20 flex flex-col gap-24 md:gap-32">
          {properties.map((p, i) => (
            <PropertyCard key={p.slug} property={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-8 md:grid-cols-12"
    >
      <div className="md:col-span-4">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-4 hairline" />
      </div>
      <div className="md:col-span-8">
        <h2 className="heading-serif text-display text-balance text-bone">
          {title}
        </h2>
        {description && (
          <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300 text-pretty">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function PropertyCard({
  property,
  reverse,
}: {
  property: (typeof properties)[number];
  reverse: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="group grid gap-8 md:grid-cols-12 md:gap-12 items-center"
    >
      <div
        className={`md:col-span-8 ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <Link
          href={`/properties/${property.slug}`}
          className="block relative"
          aria-label={`View ${property.name}`}
        >
          <LazyVideo
            src={property.hero.video}
            poster={property.hero.poster}
            posterAlt={`${property.name} cinematic walkthrough`}
            aspect="aspect-[16/10]"
            rounded="rounded-3xl"
            tapToPlayMobile
          />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5 transition-all duration-700 group-hover:ring-white/15" />
          <div className="absolute left-6 top-6 flex flex-col gap-2 items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/40 px-3 py-1.5 text-[11px] uppercase tracking-widest text-bone backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
              Now available
            </div>
            {property.rating && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/40 px-3 py-1.5 text-[11px] uppercase tracking-widest text-bone backdrop-blur-md">
                <Star size={10} className="fill-bone text-bone" strokeWidth={1} />
                {property.rating.overall.toFixed(1)} · {property.rating.reviewCount}{" "}
                {property.rating.reviewCount === 1 ? "review" : "reviews"}
              </div>
            )}
          </div>
        </Link>
      </div>

      <div
        className={`md:col-span-4 ${
          reverse ? "md:order-1 md:pr-6" : "md:pl-6"
        }`}
      >
        <p className="eyebrow">{property.highlight}</p>
        <h3 className="mt-4 heading-serif text-display-lg text-bone">
          {property.name}
        </h3>
        <p className="mt-4 max-w-md text-base text-slate-300 text-pretty">
          {property.shortDescription}
        </p>

        <dl className="mt-8 grid grid-cols-3 gap-6 max-w-md">
          <Spec label="Sleeps" value={property.maxOccupancy.toString()} />
          <Spec label="Bedrooms" value={property.bedrooms.toString()} />
          <Spec label="Baths" value={property.bathrooms.toString()} />
        </dl>

        <div className="mt-8 flex items-baseline gap-2">
          {property.pricePrefix && (
            <span className="text-xs uppercase tracking-widest text-steel-light/70">
              {property.pricePrefix}
            </span>
          )}
          <span className="font-serif text-3xl text-bone">
            {formatCurrency(property.basePrice)}
          </span>
          <span className="text-sm text-slate-300">/ night</span>
        </div>

        <Link
          href={`/properties/${property.slug}`}
          className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-bone hover:text-white group/link"
        >
          Explore Residence
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>
    </motion.article>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-ultra text-steel-light/70">
        {label}
      </dt>
      <dd className="mt-2 font-serif text-2xl text-bone">{value}</dd>
    </div>
  );
}
