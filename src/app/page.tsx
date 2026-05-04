import { Hero } from "@/components/Hero";
import { PropertyShowcase } from "@/components/PropertyShowcase";
import { AvailabilityModule } from "@/components/AvailabilityModule";
import { LocationMap } from "@/components/LocationMap";
import { GeneralInfo } from "@/components/GeneralInfo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PropertyShowcase />
      <AvailabilitySection />
      <LocationMap />
      <GeneralInfo />
    </>
  );
}

function AvailabilitySection() {
  return (
    <div id="availability" className="bg-ink-900">
      <div className="container-edge pt-24 md:pt-32 lg:pt-40">
        <div className="grid gap-8 md:grid-cols-12 mb-16">
          <div className="md:col-span-4">
            <p className="eyebrow">Availability</p>
            <div className="mt-4 hairline" />
          </div>
          <div className="md:col-span-8">
            <h2 className="heading-serif text-display text-balance text-bone">
              Reserve your nights.
            </h2>
            <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300">
              Combined live availability across both residences, synced with
              Airbnb and Vrbo, bookable directly here.
            </p>
          </div>
        </div>
      </div>
      <AvailabilityModule compact />
      <div className="h-24 md:h-32 lg:h-40" />
    </div>
  );
}
