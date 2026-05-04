"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  webm?: string;
  poster: string;
  posterAlt?: string;
  className?: string;
  /** Auto-play once visible (muted, loop). Defaults to true. */
  autoPlay?: boolean;
  /** Show built-in mute / play controls. Defaults to true. */
  controlsOverlay?: boolean;
  /** Aspect ratio class. */
  aspect?: string;
  /** Tap to play on mobile (poster shown until tapped). */
  tapToPlayMobile?: boolean;
  /** Custom rounded class. */
  rounded?: string;
  priority?: boolean;
};

export function LazyVideo({
  src,
  webm,
  poster,
  posterAlt = "",
  className,
  autoPlay = true,
  controlsOverlay = true,
  aspect = "aspect-video",
  tapToPlayMobile = true,
  rounded = "rounded-3xl",
  priority = false,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const v = videoRef.current;
    if (!v) return;
    const shouldAutoPlay = autoPlay && (!isMobile || !tapToPlayMobile);
    if (!shouldAutoPlay) return;

    const visObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 }
    );
    visObs.observe(v);
    return () => visObs.disconnect();
  }, [inView, autoPlay, isMobile, tapToPlayMobile]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden bg-ink-900",
        aspect,
        rounded,
        className
      )}
    >
      {/* Poster */}
      <Image
        src={poster}
        alt={posterAlt}
        fill
        sizes="100vw"
        priority={priority}
        className={cn(
          "object-cover transition-opacity duration-700",
          loaded && playing ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Skeleton shimmer while waiting */}
      {!loaded && <div className="absolute inset-0 skeleton" aria-hidden />}

      {inView && (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0"
          )}
          playsInline
          muted={muted}
          loop
          preload="metadata"
          poster={poster}
          onLoadedData={() => setLoaded(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {webm && <source src={webm} type="video/webm" />}
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Tap-to-play scrim on mobile */}
      {tapToPlayMobile && isMobile && !playing && (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute inset-0 z-10 flex items-center justify-center bg-ink-950/30"
          aria-label="Play video"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md">
            <Play size={20} className="ml-1 text-white" />
          </span>
        </button>
      )}

      {/* Subtle controls */}
      {controlsOverlay && (
        <div className="pointer-events-none absolute bottom-3 right-3 z-10 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:opacity-100">
          <button
            type="button"
            onClick={toggleMute}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink-950/50 text-white backdrop-blur-md transition-colors hover:bg-ink-950/70"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      )}
    </div>
  );
}
