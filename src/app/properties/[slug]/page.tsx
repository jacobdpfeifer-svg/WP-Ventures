import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Bed,
  Bath,
  Users,
  Maximize,
  Sparkles,
  ShieldCheck,
  ConciergeBell,
  Sofa,
  MapPin,
} from "lucide-react";
import { getProperty, properties, type Bedroom } from "@/data/properties";
import { LazyVideo } from "@/components/LazyVideo";
import { AmenityGrid } from "@/components/AmenityGrid";
import { Gallery } from "@/components/Lightbox";
import { AvailabilityModule } from "@/components/AvailabilityModule";
import { GuestRatings } from "@/components/GuestRatings";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return {};
  return {
    title: property.name,
    description: property.shortDescription,
    openGraph: {
      title: `${property.name} · WP Ventures`,
      description: property.shortDescription,
      images: [property.hero.poster],
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const otherProperties = properties.filter((p) => p.slug !== property.slug);

  return (
    <article>
      {/* Hero video */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-950">
        <LazyVideo
          src={property.hero.video}
          poster={property.hero.poster}
          posterAlt={`${property.name} hero`}
          aspect="absolute inset-0 w-full h-full"
          rounded="rounded-none"
          tapToPlayMobile={false}
          controlsOverlay={false}
          priority
        />
        <div className="absolute inset-0 veil-bottom" aria-hidden />
        <div className="absolute inset-0 veil-top" aria-hidden />

        <div className="relative z-10 flex h-full flex-col justify-end pb-16 md:pb-24 container-edge">
          <Link href="/#properties" className="btn-link mb-8 self-start">
            <ArrowLeft size={14} /> All Properties
          </Link>
          {property.enclave && (
            <p className="text-[10px] uppercase tracking-ultra text-steel-light/80 mb-4">
              {property.enclave}
            </p>
          )}
          <h1 className="heading-serif text-display-xl text-bone text-balance animate-fade-up">
            {property.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-slate-200 animate-fade-up text-pretty">
            {property.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-sm uppercase tracking-widest text-steel-light/80">
            {property.highlight}
          </p>
        </div>
      </section>

      {/* Specs strip */}
      <section className="bg-ink-950 border-b border-white/5">
        <div className="container-edge py-8 md:py-10">
          <ul className="grid grid-cols-2 md:grid-cols-5 gap-y-6 md:gap-x-12">
            <SpecLg icon={Users} label="Sleeps" value={property.maxOccupancy} />
            <SpecLg icon={Bed} label="Bedrooms" value={property.bedrooms} />
            <SpecLg icon={Bath} label="Bathrooms" value={property.bathrooms} />
            <SpecLg
              icon={Maximize}
              label="Square feet"
              value={property.squareFeet.toLocaleString()}
            />
            <div className="col-span-2 md:col-span-1 flex flex-col justify-center md:items-end">
              <span className="text-[10px] uppercase tracking-ultra text-steel-light/70">
                {property.pricePrefix ?? ""}
              </span>
              <span className="font-serif text-3xl text-bone">
                {formatCurrency(property.basePrice)}
                <span className="text-sm text-slate-300/70 ml-1">/ night</span>
              </span>
            </div>
          </ul>
        </div>
      </section>

      {/* The narrative */}
      <section className="bg-ink-950 py-24 md:py-32">
        <div className="container-edge grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-5">
            <p className="eyebrow">The Residence</p>
            <div className="mt-4 hairline" />
            <h2 className="mt-8 heading-serif text-display-lg text-bone text-balance">
              A space designed to disappear.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-base md:text-lg text-slate-200 leading-relaxed text-pretty">
              {property.longDescription}
            </p>
            {property.signatures && property.signatures.length > 0 && (
              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {property.signatures.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-steel-light shrink-0" />
                    <span className="text-sm text-slate-200 leading-relaxed">
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Secondary video gallery */}
        <div className="container-edge mt-16 md:mt-24 grid gap-6 md:grid-cols-2">
          {property.gallery.videos.map((v) => (
            <div key={v.label} className="group relative">
              <LazyVideo
                src={v.src}
                poster={v.poster}
                posterAlt={v.label}
                aspect="aspect-[4/3]"
              />
              <p className="mt-4 text-xs uppercase tracking-widest text-steel-light">
                {v.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hospitality strip */}
      {property.hospitality && (
        <section className="relative bg-ink-900 py-24 md:py-28 border-y border-white/5 overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(167,186,210,0.06),_transparent_60%)]"
          />
          <div className="relative container-edge">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="eyebrow">The Standard</p>
                <div className="mt-4 hairline" />
                <h2 className="mt-8 heading-serif text-display text-bone text-balance">
                  Hospitality as an art form.
                </h2>
                <p className="mt-6 text-sm text-steel-light max-w-sm">
                  Every detail is curated. Every stay is held to the same
                  uncompromising standard.
                </p>
              </div>
              <div className="md:col-span-8 grid gap-4 sm:grid-cols-2">
                {property.hospitality.linens && (
                  <Standard
                    icon={Sparkles}
                    label="Linens"
                    value={property.hospitality.linens}
                  />
                )}
                {property.hospitality.cleaning && (
                  <Standard
                    icon={ShieldCheck}
                    label="Cleaning"
                    value={property.hospitality.cleaning}
                  />
                )}
                {property.hospitality.toiletries && (
                  <Standard
                    icon={Sparkles}
                    label="Toiletries"
                    value={property.hospitality.toiletries}
                  />
                )}
                {property.hospitality.concierge && (
                  <Standard
                    icon={ConciergeBell}
                    label="Concierge"
                    value={property.hospitality.concierge}
                  />
                )}
                {property.hospitality.furnishings && (
                  <Standard
                    icon={Sofa}
                    label="Furnishings"
                    value={property.hospitality.furnishings}
                  />
                )}
                {property.hospitality.extras && (
                  <Standard
                    icon={Sparkles}
                    label="Included with your stay"
                    value={property.hospitality.extras}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      <section className="bg-ink-950 py-24 md:py-32">
        <div className="container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">Amenities</p>
            <div className="mt-4 hairline" />
            <h2 className="mt-8 heading-serif text-display text-bone text-balance">
              Considered, not catalogued.
            </h2>
          </div>
          <div className="md:col-span-8">
            <AmenityGrid amenities={property.amenities} />
          </div>
        </div>
      </section>

      {/* Bedroom Layout */}
      {property.bedroomLayout && property.bedroomLayout.length > 0 && (
        <section className="bg-ink-900 py-24 md:py-32 border-y border-white/5">
          <div className="container-edge">
            <div className="grid gap-12 md:grid-cols-12 mb-12">
              <div className="md:col-span-4">
                <p className="eyebrow">Sleeping Arrangements</p>
                <div className="mt-4 hairline" />
              </div>
              <div className="md:col-span-8">
                <h2 className="heading-serif text-display text-bone text-balance">
                  {property.bedroomLayout.length} private spaces.
                  <br />
                  <span className="italic text-steel-light">
                    Sleeps {property.maxOccupancy}.
                  </span>
                </h2>
              </div>
            </div>

            <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-2">
              {property.bedroomLayout.map((b, i) => (
                <BedroomCard key={b.name} bedroom={b} index={i} />
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Image gallery */}
      <section className="bg-ink-950 py-24 md:py-32">
        <div className="container-edge">
          <div className="grid gap-12 md:grid-cols-12 mb-12">
            <div className="md:col-span-4">
              <p className="eyebrow">Gallery</p>
              <div className="mt-4 hairline" />
            </div>
            <div className="md:col-span-8">
              <h2 className="heading-serif text-display text-bone text-balance">
                Stills from the residence.
              </h2>
            </div>
          </div>
          <Gallery images={property.gallery.images} />
        </div>
      </section>

      {/* Proximity */}
      {property.proximity && property.proximity.length > 0 && (
        <section className="bg-ink-900 py-24 md:py-32 border-y border-white/5">
          <div className="container-edge">
            <div className="grid gap-12 md:grid-cols-12 mb-12">
              <div className="md:col-span-4">
                <p className="eyebrow">Proximity</p>
                <div className="mt-4 hairline" />
              </div>
              <div className="md:col-span-8">
                <h2 className="heading-serif text-display text-bone text-balance">
                  Minutes from the lift.
                </h2>
                <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
                  {property.skiAccess}
                </p>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {property.proximity.map((p) => (
                <li
                  key={p.label}
                  className="card p-6 flex flex-col justify-between min-h-[160px]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
                    <MapPin size={14} strokeWidth={1.5} />
                  </span>
                  <div className="mt-6">
                    {p.primary && (
                      <p className="font-serif text-3xl text-bone leading-none">
                        {p.primary}
                      </p>
                    )}
                    <p className="mt-3 text-sm text-bone leading-tight">
                      {p.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-300/80 leading-tight">
                      {p.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Parking */}
      {property.parking && (
        <section className="bg-ink-950 py-24 md:py-28 border-b border-white/5">
          <div className="container-edge grid gap-12 md:grid-cols-12 items-start">
            <div className="md:col-span-4">
              <p className="eyebrow">Parking</p>
              <div className="mt-4 hairline" />
            </div>
            <div className="md:col-span-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.02]">
                <p className="text-[10px] uppercase tracking-ultra text-steel-light/70">
                  Garage
                </p>
                <p className="mt-2 text-base text-bone">
                  {property.parking.garage}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.02]">
                <p className="text-[10px] uppercase tracking-ultra text-steel-light/70">
                  Driveway
                </p>
                <p className="mt-2 text-base text-bone">
                  {property.parking.driveway}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Guest Ratings & Testimonials */}
      {property.rating && (
        <GuestRatings
          rating={property.rating}
          testimonials={property.testimonials}
          propertyName={property.name}
        />
      )}

      {/* Availability */}
      <div id="availability" className="bg-ink-900">
        <AvailabilityModule defaultPropertySlug={property.slug} />
      </div>

      {/* Other properties */}
      <section className="bg-ink-950 py-24 md:py-32 border-t border-white/5">
        <div className="container-edge">
          <p className="eyebrow">Continue</p>
          <h2 className="mt-4 heading-serif text-display text-bone text-balance">
            The other residence.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {otherProperties.map((p) => (
              <Link
                key={p.slug}
                href={`/properties/${p.slug}`}
                className="group relative block overflow-hidden rounded-3xl"
              >
                <LazyVideo
                  src={p.hero.video}
                  poster={p.hero.poster}
                  posterAlt={p.name}
                  aspect="aspect-[16/10]"
                  controlsOverlay={false}
                />
                <div className="absolute inset-x-0 bottom-0 p-8 veil-bottom">
                  <p className="text-xs uppercase tracking-widest text-steel-light">
                    {p.highlight}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-bone flex items-center gap-3">
                    {p.name}
                    <ArrowRight
                      size={20}
                      className="transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function SpecLg({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  label: string;
  value: string | number;
}) {
  return (
    <li className="flex items-center gap-4">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
        <Icon size={16} strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-[10px] uppercase tracking-ultra text-steel-light/70">
          {label}
        </p>
        <p className="font-serif text-2xl text-bone leading-tight">{value}</p>
      </div>
    </li>
  );
}

function Standard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-800/40 p-6 backdrop-blur-sm">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
        <Icon size={14} strokeWidth={1.5} />
      </span>
      <p className="mt-5 text-[10px] uppercase tracking-ultra text-steel-light/70">
        {label}
      </p>
      <p className="mt-2 text-base text-bone leading-snug">{value}</p>
    </div>
  );
}

function BedroomCard({ bedroom, index }: { bedroom: Bedroom; index: number }) {
  return (
    <li className="bg-ink-900 p-8 md:p-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[10px] uppercase tracking-ultra text-steel-light/70">
          0{index + 1}
        </p>
        <p className="text-xs uppercase tracking-widest text-steel-light">
          {bedroom.bed}
        </p>
      </div>
      <h3 className="mt-3 font-serif text-2xl text-bone">{bedroom.name}</h3>
      {bedroom.features && bedroom.features.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {bedroom.features.map((f) => (
            <li
              key={f}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-200"
            >
              {f}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
