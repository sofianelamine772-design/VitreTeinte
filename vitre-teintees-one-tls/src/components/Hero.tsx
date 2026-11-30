import Image from "next/image";
import Link from "next/link";
import { site, whatsappUrl } from "@/lib/site";
import { Arrow, Check, Clock, WhatsApp } from "./Icons";

const stats = [
  { value: "99 %", label: "des UV bloqués" },
  { value: "-60 %", label: "de chaleur" },
  { value: "1h30", label: "pour toutes les vitres" },
  { value: "99 €", label: "toutes les vitres" },
];

const trust = ["Films haute qualité garantis", "Pose sans bulles", "Sur rendez-vous"];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-24 sm:pt-28 lg:pt-36">
      {/* Fond : logo en filigrane, halo doré + trame fine */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/dz-logo.avif"
          alt=""
          width={960}
          height={960}
          priority
          sizes="(min-width: 1024px) 900px, 130vw"
          className="absolute left-1/2 top-1/2 w-[130vw] max-w-none -translate-x-1/2 -translate-y-[55%] opacity-[0.16] [mask-image:radial-gradient(circle,#000_45%,transparent_70%)] sm:w-[56rem]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_75%_20%,rgba(212,166,74,0.14),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent_75%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/[0.07] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {site.name} · {site.subName}
          </p>

          <h1 className="font-display mt-6 text-[2.5rem] uppercase leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
            <span className="text-chrome block">Vos vitres,</span>
            <span className="text-gold block">votre style.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg lg:mx-0">
            Pose de films teintés haut de gamme à {site.city}. Moins de chaleur, plus d&apos;intimité
            et une protection UV maximale, à partir de <span className="font-semibold text-white">25 €</span>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/reservation"
              className="bg-gold group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-bold text-ink shadow-lg shadow-gold/10 transition hover:brightness-110"
            >
              Réserver un créneau
              <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 font-semibold text-white transition hover:border-[#25D366]/60 hover:bg-[#25D366]/[0.06]"
            >
              <WhatsApp className="h-5 w-5 text-[#25D366]" />
              Devis sur WhatsApp
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-sm text-white/55 lg:justify-start">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Visuel : deux réalisations superposées + pastille promo */}
        <div className="relative mx-auto h-[25rem] w-full max-w-[22rem] sm:h-[30rem] sm:max-w-[26rem]">
          <div className="absolute right-0 top-0 w-[58%] rotate-[5deg] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/70">
            <Image
              src="/images/realisation-3.avif"
              alt="Porsche Cayenne blanc avec vitres arrière teintées"
              width={900}
              height={1600}
              sizes="(min-width: 640px) 240px, 200px"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[62%] -rotate-[4deg] overflow-hidden rounded-3xl border border-gold/40 shadow-2xl shadow-black/80">
            <Image
              src="/images/realisation-2.avif"
              alt="Audi A3 grise avec vitres arrière teintées"
              width={900}
              height={1600}
              priority
              sizes="(min-width: 640px) 260px, 220px"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -left-2 top-6 rounded-2xl border border-gold/40 bg-ink/95 px-4 py-3 shadow-xl shadow-black/60 sm:-left-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Promo</p>
            <p className="font-display text-2xl text-white">99 €</p>
            <p className="text-xs text-white/55">toutes les vitres</p>
          </div>
          <div className="absolute -right-1 bottom-10 flex items-center gap-2 rounded-full border border-white/10 bg-ink/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl shadow-black/60 sm:-right-4">
            <Clock className="h-4 w-4 text-gold" />
            Pose en 1h30
          </div>
        </div>
      </div>

      <div className="border-y border-white/[0.06] bg-coal">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse px-4 py-6 text-center sm:py-8 ${
                i % 2 === 1 ? "border-l border-white/[0.06]" : ""
              } ${i >= 2 ? "border-t border-white/[0.06] md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="mt-1.5 text-[11px] uppercase tracking-[0.15em] text-white/45 sm:text-xs">{s.label}</dt>
              <dd className="font-display text-xl text-gold sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
