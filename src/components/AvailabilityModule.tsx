"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { properties } from "@/data/properties";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

type SelectedRange = {
  start: Date | null;
  end: Date | null;
};

type Props = {
  defaultPropertySlug?: string;
  compact?: boolean;
};

export function AvailabilityModule({
  defaultPropertySlug,
  compact = false,
}: Props) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [propertySlug, setPropertySlug] = useState<string>(
    defaultPropertySlug ?? "all"
  );
  const [view, setView] = useState<Date>(today);
  const [range, setRange] = useState<SelectedRange>({ start: null, end: null });

  const property = properties.find((p) => p.slug === propertySlug);

  // Demo unavailable dates (in real life this comes from the booking API)
  const unavailable = useMemo(() => {
    const set = new Set<string>();
    const seed = propertySlug === "summit-haus" ? 7 : 11;
    for (let i = 0; i < 60; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + ((i * seed) % 90) + 1);
      if ((d.getDate() % 5 === 0) || (d.getDate() % 7 === 0)) {
        set.add(d.toDateString());
      }
    }
    return set;
  }, [today, propertySlug]);

  const handleDayClick = (date: Date) => {
    if (date < today) return;
    if (unavailable.has(date.toDateString())) return;

    if (!range.start || (range.start && range.end)) {
      setRange({ start: date, end: null });
    } else if (date < range.start) {
      setRange({ start: date, end: null });
    } else {
      setRange({ ...range, end: date });
    }
  };

  const totalNights =
    range.start && range.end
      ? Math.max(
          1,
          Math.round(
            (range.end.getTime() - range.start.getTime()) / (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const nightly = property?.basePrice ?? 1850;
  const subtotal = totalNights * nightly;

  return (
    <section
      id={compact ? undefined : "availability"}
      aria-label="Availability and booking"
      className={cn(
        "relative",
        !compact && "bg-ink-900 py-24 md:py-32 lg:py-40"
      )}
    >
      <div className="container-edge">
        {!compact && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 md:grid-cols-12 mb-16"
          >
            <div className="md:col-span-4">
              <p className="eyebrow">Availability</p>
              <div className="mt-4 hairline" />
            </div>
            <div className="md:col-span-8">
              <h2 className="heading-serif text-display text-balance text-bone">
                Reserve your dates.
              </h2>
              <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
                Select a property, choose your nights, and we&apos;ll confirm within the hour.
              </p>
            </div>
          </motion.div>
        )}

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 card p-6 md:p-10">
            {/* Property filter */}
            <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter by property">
              <FilterChip
                label="Both Properties"
                active={propertySlug === "all"}
                onClick={() => setPropertySlug("all")}
              />
              {properties.map((p) => (
                <FilterChip
                  key={p.slug}
                  label={p.name}
                  active={propertySlug === p.slug}
                  onClick={() => setPropertySlug(p.slug)}
                />
              ))}
            </div>

            <Calendar
              viewDate={view}
              setViewDate={setView}
              today={today}
              unavailable={unavailable}
              range={range}
              onDayClick={handleDayClick}
            />

            <Legend />
          </div>

          <aside className="lg:col-span-2 card p-6 md:p-10 self-start">
            <p className="eyebrow">Your stay</p>

            <dl className="mt-6 space-y-5">
              <Field
                label="Property"
                value={
                  property?.name ?? "Both - show combined availability"
                }
              />
              <Field
                label="Check-in"
                value={range.start ? formatDate(range.start) : "Select a date"}
                muted={!range.start}
              />
              <Field
                label="Check-out"
                value={range.end ? formatDate(range.end) : "Select a date"}
                muted={!range.end}
              />
              <Field
                label="Nights"
                value={totalNights ? totalNights.toString() : "-"}
                muted={!totalNights}
              />
            </dl>

            <div className="my-8 divider-glow" />

            <div className="space-y-3">
              <Row
                left={`${formatCurrency(nightly)} × ${totalNights || 0} nights`}
                right={subtotal ? formatCurrency(subtotal) : "-"}
              />
              <Row left="Cleaning" right={subtotal ? "$650" : "-"} />
              <Row left="Resort fee" right={subtotal ? "$320" : "-"} />
            </div>

            <div className="my-6 divider-glow" />

            <div className="flex items-baseline justify-between">
              <span className="text-sm uppercase tracking-widest text-steel-light">
                Estimated total
              </span>
              <span className="font-serif text-3xl text-bone">
                {subtotal ? formatCurrency(subtotal + 970) : "-"}
              </span>
            </div>

            <button
              type="button"
              disabled={!range.start || !range.end}
              className="btn-primary mt-8 w-full justify-center disabled:cursor-not-allowed disabled:opacity-40"
            >
              {range.start && range.end ? "Request Booking" : "Select dates to continue"}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-slate-300/80">
              No charge today. We&apos;ll confirm details and send a secure
              reservation link within the hour.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors",
        active
          ? "border-bone bg-bone text-ink-900"
          : "border-white/15 text-slate-300 hover:border-white/30 hover:text-bone"
      )}
    >
      {label}
    </button>
  );
}

function Calendar({
  viewDate,
  setViewDate,
  today,
  unavailable,
  range,
  onDayClick,
}: {
  viewDate: Date;
  setViewDate: (d: Date) => void;
  today: Date;
  unavailable: Set<string>;
  range: SelectedRange;
  onDayClick: (d: Date) => void;
}) {
  const month = viewDate.getMonth();
  const year = viewDate.getFullYear();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = firstDay.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const isInRange = (d: Date) =>
    range.start && range.end && d >= range.start && d <= range.end;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-bone hover:bg-white/5"
          aria-label="Previous month"
        >
          <ChevronLeft size={16} />
        </button>
        <h3 className="font-serif text-xl text-bone tracking-wide">
          {monthLabel}
        </h3>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-bone hover:bg-white/5"
          aria-label="Next month"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-2 text-center text-[10px] uppercase tracking-widest text-steel-light/70 mb-2">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} className="aspect-square" />;
          const past = d < today;
          const isUnavailable = unavailable.has(d.toDateString());
          const isStart = range.start && d.toDateString() === range.start.toDateString();
          const isEnd = range.end && d.toDateString() === range.end.toDateString();
          const inRange = isInRange(d);
          const disabled = past || isUnavailable;

          return (
            <button
              type="button"
              key={i}
              disabled={disabled}
              onClick={() => onDayClick(d)}
              aria-label={`${formatDate(d)}${
                isUnavailable ? ", unavailable" : ""
              }`}
              className={cn(
                "relative aspect-square text-sm flex items-center justify-center rounded-lg transition-colors",
                disabled
                  ? "text-slate-500/40 line-through cursor-not-allowed"
                  : "text-bone hover:bg-white/10",
                inRange && !isStart && !isEnd && "bg-steel-light/15 text-bone",
                (isStart || isEnd) && "bg-bone text-ink-900 font-medium hover:bg-bone"
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-300">
      <li className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-bone" /> Selected
      </li>
      <li className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-steel-light/30" /> In range
      </li>
      <li className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm border border-white/15" /> Available
      </li>
      <li className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-slate-500/30" /> Unavailable
      </li>
    </ul>
  );
}

function Field({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-ultra text-steel-light/70">
        {label}
      </dt>
      <dd
        className={cn(
          "mt-1.5 font-serif text-lg",
          muted ? "text-slate-400" : "text-bone"
        )}
      >
        {value}
      </dd>
    </div>
  );
}

function Row({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-300">{left}</span>
      <span className="text-bone">{right}</span>
    </div>
  );
}
