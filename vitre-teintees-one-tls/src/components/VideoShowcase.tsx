"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import { Arrow, Check } from "./Icons";

const points = [
  "Découpe et pose à la main, vitre par vitre",
  "Films haute qualité garantis",
  `Atelier à ${site.city} (31200)`,
];

export default function VideoShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Lecture automatique quand la vidéo arrive à l'écran, pause quand elle en sort
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative bg-coal py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[300px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-ink shadow-2xl shadow-black/60">
            <video
              ref={ref}
              src="/videos/pose-vitres-teintees.mp4"
              poster="/images/video-poster.avif"
              muted={muted}
              loop
              playsInline
              preload="metadata"
              width={464}
              height={832}
              className="block h-auto w-full"
              aria-label="Vidéo d'un véhicule après la pose de vitres teintées"
            />
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={!muted}
              className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-black/80"
            >
              {muted ? "Activer le son" : "Couper le son"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={120} className="text-center lg:text-left">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">En vidéo</p>
          <h2 className="font-display text-[1.7rem] uppercase leading-[1.1] sm:text-[2.6rem]">
            <span className="text-chrome">Le résultat,</span> <span className="text-gold">en vrai</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/55 lg:mx-0">
            Un rendu net, sans bulles ni plis, pour un look plus élégant et un habitacle à l&apos;abri des regards.
          </p>
          <ul className="mx-auto mt-6 max-w-md space-y-3 text-left lg:mx-0">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/75">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-light">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link
            href="/reservation#calendly"
            className="bg-gold group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-bold text-ink transition hover:brightness-110"
          >
            Réserver un créneau
            <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
