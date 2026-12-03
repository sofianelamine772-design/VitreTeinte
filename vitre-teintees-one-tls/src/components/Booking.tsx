"use client";

import { useEffect, useRef, useState } from "react";
import { calendlyFor, site, whatsappUrl } from "@/lib/site";
import { findOffer, pricing } from "@/lib/pricing";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Check, Clock, MapPin, Snapchat } from "./Icons";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

type Calendly = {
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement; prefill?: object }) => void;
};

declare global {
  interface Window {
    Calendly?: Calendly;
  }
}

// Couleurs du site passées à Calendly pour un widget fondu dans le design
const widgetUrl = (base: string, note?: string) =>
  `${base}?${new URLSearchParams({
    hide_gdpr_banner: "1",
    hide_landing_page_details: "1",
    background_color: "0c0c0d",
    text_color: "e9e9eb",
    primary_color: "d4a64a",
    // Prestation choisie : pré-remplit la 2ᵉ question du formulaire Calendly
    // (a2 = « Prestation » ; la 1ʳᵉ, a1, est « Numéro de téléphone » et reste vide).
    // Doublée en UTM pour la retrouver même si la question est absente.
    ...(note ? { a2: note, utm_source: "site", utm_campaign: note } : {}),
  })
    .toString()
    .replace(/\+/g, "%20")}`;

function loadScript(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
  return new Promise((resolve, reject) => {
    const s = existing ?? document.createElement("script");
    s.addEventListener("load", () => resolve(), { once: true });
    s.addEventListener("error", () => reject(), { once: true });
    if (!existing) {
      s.src = SCRIPT_SRC;
      s.async = true;
      document.body.appendChild(s);
    }
  });
}

const perks = [
  "Créneau confirmé immédiatement",
  "Rappel automatique par e-mail",
  "Modification ou annulation en 1 clic",
];

export default function Booking({ hideHeading = false, offerId }: { hideHeading?: boolean; offerId?: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [booked, setBooked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(findOffer(offerId)?.id ?? "");
  const offer = findOffer(selected);
  const minutes = offer?.minutes;
  const choose = (id: string) => {
    setSelected(id);
    setBooked(false);
    if (!id) setState("idle");
  };
  const url = widgetUrl(calendlyFor(offer?.minutes), offer ? `${offer.name} (${offer.price} €)` : undefined);

  // Chargement différé : le script Calendly n'est téléchargé qu'à l'approche de la section
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setVisible(true);
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // (Re)charge le calendrier à l'ouverture et à chaque changement de prestation
  useEffect(() => {
    // Pas de calendrier tant que la prestation (donc la durée) n'est pas choisie
    if (!visible || !minutes) return;
    let cancelled = false;
    setState("loading");
    loadScript()
      .then(() => {
        if (cancelled) return;
        if (!widget.current || !window.Calendly) throw new Error();
        widget.current.innerHTML = "";
        window.Calendly.initInlineWidget({ url, parentElement: widget.current });
      })
      .catch(() => !cancelled && setState("error"));
    // Filet de sécurité si l'événement « event_type_viewed » n'arrive pas
    const t = setTimeout(() => setState((s) => (s === "loading" ? "ready" : s)), 6000);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [visible, url, minutes]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com" || typeof e.data?.event !== "string") return;
      if (e.data.event === "calendly.event_type_viewed") setState("ready");
      if (e.data.event === "calendly.event_scheduled") setBooked(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section id="reservation" className="relative overflow-hidden bg-coal pb-16 pt-4 sm:pb-24 lg:pb-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {!hideHeading && (<SectionHeading
          eyebrow="Réservation en ligne"
          title="Réservez votre"
          highlight="créneau"
          text="Choisissez directement le jour et l'heure de votre rendez-vous. Confirmation instantanée, sans appel ni attente."
        />)}

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal className="flex flex-col gap-5">
            <div className="border-gold-gradient rounded-2xl p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">Rendez-vous</p>
              <h3 className="mt-3 font-display text-xl uppercase leading-snug text-white">
                Pose de vitres teintées
              </h3>
              <div className="mt-6 space-y-4 text-sm text-white/70">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/45">Prestation</span>
                  <select
                    value={selected}
                    onChange={(e) => {
                      choose(e.target.value);
                      // Sur mobile le calendrier est sous cette carte : on y descend directement
                      if (e.target.value && window.matchMedia("(max-width: 1023px)").matches) {
                        requestAnimationFrame(() =>
                          wrapper.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
                        );
                      }
                    }}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-white outline-none transition focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="">— Choisissez votre prestation —</option>
                    {pricing.map((g) => (
                      <optgroup key={g.title} label={g.title}>
                        {g.offers.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.name} · {o.price} €
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
                {offer && (
                  <p className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gold" />
                    {offer.duration ? `Créneau de ${offer.duration}` : "Durée sur devis"} · {offer.price} €
                  </p>
                )}
                <p className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gold" /> {site.area}
                </p>
              </div>
              <div className="gold-line my-7" />
              <ul className="space-y-3.5">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-white/75">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-light">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-ink/50 p-7 text-sm leading-relaxed text-white/55">
              <p>
                Pensez à préciser le <span className="text-white">modèle de votre véhicule</span> et
                la <span className="text-white">teinte souhaitée</span> lors de la réservation.
              </p>
              <a
                href={site.snapchatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-white transition hover:text-gold-light"
              >
                <Snapchat className="h-4 w-4 text-[#FFFC00]" />
                Une question avant ? {site.snapchat}
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div
              ref={wrapper}
              id="calendly"
              className="border-gold-gradient relative overflow-hidden rounded-2xl"
            >
              {booked && (
                <div className="flex items-center gap-3 border-b border-gold/30 bg-gold/10 px-6 py-4 text-sm text-gold-light">
                  <Check className="h-5 w-5 shrink-0" />
                  Rendez-vous confirmé ! Vous allez recevoir un e-mail de confirmation.
                </div>
              )}

              {!offer && (
                <div className="absolute inset-0 z-20 overflow-y-auto bg-coal p-5 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Étape 1</p>
                  <p className="font-display mt-2 text-xl uppercase text-white sm:text-2xl">Choisissez votre prestation</p>
                  <p className="mt-2 text-sm text-white/50">
                    Le calendrier affichera ensuite les créneaux à la bonne durée.
                  </p>
                  <div className="mt-6 space-y-6">
                    {pricing.map((g) => (
                      <div key={g.title}>
                        <p className="mb-2.5 text-xs uppercase tracking-[0.2em] text-white/40">{g.title}</p>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {g.offers.map((o) => (
                            <button
                              key={o.id}
                              type="button"
                              onClick={() => choose(o.id)}
                              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                                o.promo
                                  ? "border-gold/50 bg-gold/[0.07] hover:border-gold"
                                  : "border-white/10 bg-ink/60 hover:border-gold/50"
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-white">{o.name}</span>
                                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/45">
                                  <Clock className="h-3.5 w-3.5 text-gold" />
                                  {o.duration ?? "Durée sur devis"}
                                </span>
                              </span>
                              <span className="font-display shrink-0 text-lg text-gold-light">{o.price}€</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {offer && !offer.minutes && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-coal p-8 text-center">
                  <p className="font-display text-xl uppercase text-white">{offer.name}</p>
                  <p className="max-w-sm text-white/55">
                    La durée de cette prestation dépend de l&apos;état du véhicule. Envoyez-nous une photo sur
                    WhatsApp : on vous confirme le prix et un créneau.
                  </p>
                  <a
                    href={whatsappUrl(`Bonjour, je souhaite un rendez-vous pour : ${offer.name} (${offer.price} €).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-white transition hover:brightness-110"
                  >
                    Demander un créneau sur WhatsApp
                  </a>
                  <button type="button" onClick={() => choose("")} className="text-sm text-white/45 underline underline-offset-4 hover:text-white">
                    Choisir une autre prestation
                  </button>
                </div>
              )}

              {offer?.minutes && state !== "ready" && state !== "error" && (
                <div
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-coal p-8"
                  role="status"
                  aria-live="polite"
                >
                  <span className="relative grid h-20 w-20 place-items-center">
                    <span className="absolute inset-0 rounded-full border-4 border-white/10" />
                    <span className="calendly-spinner absolute inset-0 rounded-full border-4 border-transparent border-t-gold border-r-gold/60" />
                    <Clock className="h-7 w-7 text-gold" />
                  </span>
                  <div className="text-center">
                    <p className="font-semibold text-white">Chargement du calendrier…</p>
                    <p className="mt-1.5 text-sm text-white/45">Vos créneaux disponibles arrivent dans un instant.</p>
                  </div>
                </div>
              )}

              {state === "error" ? (
                <div className="flex min-h-[28rem] flex-col items-center justify-center gap-5 p-8 text-center">
                  <p className="text-white/60">Le calendrier n&apos;a pas pu se charger.</p>
                  <a
                    href={calendlyFor(offer?.minutes)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold rounded-full px-8 py-4 font-bold text-ink"
                  >
                    Réserver sur Calendly
                  </a>
                </div>
              ) : (
                <div ref={widget} className="h-[700px] w-full sm:h-[760px]" />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
