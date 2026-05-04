"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  Calendar,
  DollarSign,
  Home,
  Car,
  Mountain,
  Phone,
  Sparkles,
} from "lucide-react";
import { properties } from "@/data/properties";

const sections = [
  {
    id: "pricing",
    icon: DollarSign,
    title: "Pricing",
    description: "Seasonal nightly rates across both properties.",
    body: <PricingTable />,
  },
  {
    id: "stay",
    icon: Calendar,
    title: "Check-in & Check-out",
    description: "Arrival, departure, and stay details.",
    body: (
      <ul className="grid gap-4 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
        <InfoCard label="Check-in">4:00 PM · Self-arrival via smart lock</InfoCard>
        <InfoCard label="Check-out">10:00 AM · Late checkout on request</InfoCard>
        <InfoCard label="Minimum stay">2 nights · 4 nights during peak</InfoCard>
        <InfoCard label="Guest concierge">24/7 on-call during your stay</InfoCard>
      </ul>
    ),
  },
  {
    id: "hospitality",
    icon: Sparkles,
    title: "Hospitality Standards",
    description:
      "Hospitality as an art form, every detail held to the same uncompromising standard.",
    body: (
      <ul className="grid gap-4 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
        <InfoCard label="Linens">Ritz-Carlton bedding throughout</InfoCard>
        <InfoCard label="Cleaning">67-point inspection between every stay</InfoCard>
        <InfoCard label="Toiletries">Spa-grade in every bathroom</InfoCard>
        <InfoCard label="Concierge">Dedicated concierge for every detail</InfoCard>
        <InfoCard label="Furnishings">
          Professionally furnished by Room &amp; Board
        </InfoCard>
        <InfoCard label="Pre-arrival">
          Grocery, ski rental, and transfer coordination on request
        </InfoCard>
      </ul>
    ),
  },
  {
    id: "rules",
    icon: Home,
    title: "House Rules",
    description: "A few simple expectations.",
    body: (
      <ul className="grid gap-3 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
        <RuleItem>No smoking indoors</RuleItem>
        <RuleItem>Quiet hours after 10 PM</RuleItem>
        <RuleItem>Pets considered with prior approval</RuleItem>
        <RuleItem>Events with prior approval only</RuleItem>
        <RuleItem>Max occupancy strictly enforced</RuleItem>
        <RuleItem>Damage deposit required for all stays</RuleItem>
      </ul>
    ),
  },
  {
    id: "parking",
    icon: Car,
    title: "Parking",
    description: "Heated garages and guest parking at both residences.",
    body: <ParkingMatrix />,
  },
  {
    id: "ski",
    icon: Mountain,
    title: "Ski Access",
    description: "Lifts, gear, and trail access.",
    body: <SkiAccessMatrix />,
  },
  {
    id: "support",
    icon: Phone,
    title: "Contact & Support",
    description: "Reach the team anytime.",
    body: (
      <ul className="grid gap-4 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
        <InfoCard label="Reservations">+1 (970) 555-0142</InfoCard>
        <InfoCard label="Concierge">stay@wpventures.com</InfoCard>
        <InfoCard label="Press">press@wpventures.com</InfoCard>
        <InfoCard label="Hours">Mon–Sun, 7 AM – 10 PM MT</InfoCard>
      </ul>
    ),
  },
];

export function GeneralInfo() {
  const [open, setOpen] = useState<string | null>("pricing");

  return (
    <section
      id="info"
      aria-label="General information"
      className="relative bg-ink-900 py-24 md:py-32 lg:py-40"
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
            <p className="eyebrow">Information</p>
            <div className="mt-4 hairline" />
          </div>
          <div className="md:col-span-8">
            <h2 className="heading-serif text-display text-balance text-bone">
              The essentials.
            </h2>
            <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
              Everything you need to know: pricing, access, and the practical
              rhythms of staying with us.
            </p>
          </div>
        </motion.div>

        <ul className="border-t border-white/5">
          {sections.map((s) => {
            const Icon = s.icon;
            const isOpen = open === s.id;
            return (
              <li key={s.id} className="border-b border-white/5">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${s.id}`}
                  className="group flex w-full items-center gap-6 py-8 md:py-10 text-left"
                >
                  <span className="hidden md:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
                    <Icon size={16} strokeWidth={1.5} />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl md:text-3xl text-bone">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300/70">
                      {s.description}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-bone transition-transform group-hover:bg-white/5">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${s.id}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="md:pl-[72px] pb-10 pr-4">{s.body}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function PricingTable() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {properties.map((p) => (
        <div key={p.slug} className="rounded-2xl border border-white/10 p-6">
          <h4 className="font-serif text-xl text-bone">{p.name}</h4>
          <ul className="mt-4 divide-y divide-white/5">
            {p.seasonalRates.map((r) => (
              <li
                key={r.label}
                className="flex items-baseline justify-between py-3 gap-3"
              >
                <div>
                  <p className="text-sm text-bone">{r.label}</p>
                  <p className="text-xs text-slate-300/70">{r.range}</p>
                </div>
                <span className="font-serif text-lg text-bone whitespace-nowrap">
                  {r.nightly}
                  <span className="ml-1 text-xs text-slate-300/70">/ night</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ParkingMatrix() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
      {properties.map((p) =>
        p.parking ? (
          <InfoCard key={`${p.slug}-garage`} label={`${p.name} · Garage`}>
            {p.parking.garage}
          </InfoCard>
        ) : null
      )}
      {properties.map((p) =>
        p.parking ? (
          <InfoCard key={`${p.slug}-drive`} label={`${p.name} · Driveway`}>
            {p.parking.driveway}
          </InfoCard>
        ) : null
      )}
      <InfoCard label="EV charging">
        Level 2 chargers at both properties
      </InfoCard>
      <InfoCard label="Snow removal">
        Daily during winter season, driveways and walks
      </InfoCard>
    </ul>
  );
}

function SkiAccessMatrix() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 text-sm text-slate-300 leading-relaxed">
      {properties.map((p) => (
        <InfoCard key={p.slug} label={p.name}>
          {p.skiAccess}
        </InfoCard>
      ))}
      <InfoCard label="Gear storage">
        Heated boot dryers and dedicated ski grabbers in every garage
      </InfoCard>
      <InfoCard label="Lift tickets">
        Concierge can arrange Ikon and day passes
      </InfoCard>
    </ul>
  );
}

function InfoCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
      <p className="text-[10px] uppercase tracking-ultra text-steel-light/70">
        {label}
      </p>
      <p className="mt-2 text-sm text-bone">{children}</p>
    </li>
  );
}

function RuleItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <span className="mt-1.5 h-1 w-1 rounded-full bg-steel-light" />
      <span className="text-sm text-slate-200">{children}</span>
    </li>
  );
}
