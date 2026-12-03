import Link from "next/link";
import { pricing } from "@/lib/pricing";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Arrow, Clock } from "./Icons";

export default function Pricing({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section id="tarifs" className="relative bg-coal py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Tarifs"
            title="Des prix"
            highlight="transparents"
            text="Un prix fixe par prestation, avec la durée de pose. Réservez votre créneau en ligne."
          />
        )}

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {pricing.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 120} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-ink/50 p-5 sm:p-7">
                <h3 className="font-display text-sm uppercase text-gold">{group.title}</h3>
                <ul className="mt-5 space-y-3">
                  {group.offers.map((o) => (
                    <li key={o.id}>
                      <Link
                        href={`/reservation?prestation=${o.id}#calendly`}
                        className={`group relative block rounded-xl border p-4 transition-colors ${
                          o.promo
                            ? "border-gold/60 bg-gold/[0.08] hover:border-gold"
                            : "border-white/[0.08] bg-coal hover:border-gold/50"
                        }`}
                      >
                        {o.promo && (
                          <span className="bg-gold absolute -top-2.5 right-4 rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
                            Promo
                          </span>
                        )}
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="font-semibold text-white">{o.name}</p>
                            {o.detail && <p className="mt-1 text-sm leading-snug text-white/50">{o.detail}</p>}
                            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/45">
                              {o.duration && (
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="h-3.5 w-3.5 text-gold" />
                                  {o.duration}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1 font-semibold text-gold-light transition group-hover:translate-x-0.5">
                                Réserver <Arrow className="h-3 w-3" />
                              </span>
                            </p>
                          </div>
                          <p className={`shrink-0 font-display text-2xl ${o.promo ? "text-gold" : "text-chrome"}`}>
                            {o.price}€
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <Link
              href="/reservation#calendly"
              className="bg-gold group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-bold text-ink transition hover:brightness-110"
            >
              Réserver un créneau
              <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
