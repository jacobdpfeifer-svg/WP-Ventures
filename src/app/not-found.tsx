import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(167,186,210,0.08),_transparent_70%)]" />
      <div className="relative z-10 container-edge text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-6 heading-serif text-display-xl text-bone text-balance">
          A summit not found.
        </h1>
        <p className="mt-6 text-base md:text-lg text-slate-300 max-w-md mx-auto">
          The path you followed has drifted off the map. Let&apos;s head back to base.
        </p>
        <Link href="/" className="btn-primary mt-10 inline-flex">
          <ArrowLeft size={16} /> Return Home
        </Link>
      </div>
    </section>
  );
}
