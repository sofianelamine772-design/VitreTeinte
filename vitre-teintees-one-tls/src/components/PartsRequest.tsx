"use client";

import { useState, type MouseEvent } from "react";
import { instagramDmUrl, site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Car, Check, Copy, Instagram, WhatsApp, Wrench } from "./Icons";

const suggestions = [
  "Pare-choc avant",
  "Pare-choc arrière",
  "Rétroviseur",
  "Phare avant",
  "Feu arrière",
  "Aile avant",
  "Capot",
  "Calandre",
  "Portière",
  "Hayon / coffre",
];

const sides = ["Gauche", "Droite", "Les deux"] as const;

// Met en forme une plaque SIV au fil de la frappe : AB123CD → AB-123-CD.
// Les autres formats (anciennes plaques, étrangères) sont laissés tels quels.
function formatPlate(value: string) {
  const raw = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const siv = raw.match(/^([A-Z]{2})(\d{0,3})([A-Z]{0,2})$/);
  if (siv) return [siv[1], siv[2], siv[3]].filter(Boolean).join("-");
  return value.toUpperCase().replace(/[^A-Z0-9 -]/g, "").slice(0, 12);
}

const plateOk = (plate: string) => {
  const raw = plate.replace(/[^A-Z0-9]/g, "");
  return /^[A-Z]{2}-\d{3}-[A-Z]{2}$/.test(plate) || (!/^[A-Z]{2}\d{0,3}[A-Z]{0,2}$/.test(raw) && raw.length >= 5);
};

// Copie compatible avec les navigateurs qui refusent l'API presse-papiers
function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } finally {
    ta.remove();
  }
}

export default function PartsRequest({ hideHeading = false }: { hideHeading?: boolean }) {
  const [part, setPart] = useState("");
  const [plate, setPlate] = useState("");
  const [side, setSide] = useState<string>("");
  const [details, setDetails] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const partOk = part.trim().length >= 2;
  const plateValid = plateOk(plate);
  const valid = partOk && plateValid;

  const message = [
    `Bonjour ${site.name} 👋`,
    "Je recherche une pièce carrosserie :",
    "",
    `🔧 Pièce : ${part.trim() || "…"}`,
    `🚗 Immatriculation : ${plate || "…"}`,
    ...(side ? [`↔️ Côté : ${side}`] : []),
    ...(details.trim() ? [`📝 Précisions : ${details.trim()}`] : []),
    "",
    "Pouvez-vous me faire un prix et me dire le délai ? Merci !",
  ].join("\n");

  // Le lien Instagram s'ouvre nativement ; on copie le message juste avant
  const onInstagram = (e: MouseEvent<HTMLAnchorElement>) => {
    setTouched(true);
    if (!valid) {
      e.preventDefault();
      return;
    }
    copyText(message);
    setSent(true);
    setCopied(true);
  };

  const onWhatsApp = (e: MouseEvent<HTMLAnchorElement>) => {
    setTouched(true);
    if (!valid) e.preventDefault();
  };

  const recopy = () => {
    copyText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const field =
    "mt-2 w-full rounded-xl border bg-ink/70 px-4 py-3.5 text-[16px] text-white outline-none transition placeholder:text-white/30 focus:border-gold/60 focus:ring-2 focus:ring-gold/20";

  return (
    <section id="pieces" className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[50rem] max-w-full -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(212,166,74,0.08)_0%,transparent_65%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Pièces carrosserie"
            title="La pièce qu'il vous faut,"
            highlight="on la trouve"
            text="Pare-choc, rétro, phare, aile… Indiquez la pièce et votre plaque : on vous répond avec un prix sur Instagram."
          />
        )}

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="border-gold-gradient relative rounded-2xl bg-coal p-5 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Votre demande</p>

              <label className="mt-5 block">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Pièce recherchée <span className="text-gold">*</span>
                </span>
                <input
                  value={part}
                  onChange={(e) => setPart(e.target.value)}
                  placeholder="Ex. pare-choc avant"
                  autoComplete="off"
                  maxLength={80}
                  aria-invalid={touched && !partOk}
                  className={`${field} ${touched && !partOk ? "border-red-500/70" : "border-white/10"}`}
                />
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPart(s)}
                    className={`rounded-full border px-3 py-1.5 text-[13px] transition ${
                      part === s
                        ? "border-gold bg-gold/15 text-gold-light"
                        : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <label className="mt-6 block">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Plaque d&apos;immatriculation <span className="text-gold">*</span>
                </span>
                <div
                  className={`mt-2 flex overflow-hidden rounded-xl border bg-white transition focus-within:ring-2 focus-within:ring-gold/30 ${
                    touched && !plateValid ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <span className="flex w-11 shrink-0 flex-col items-center justify-center bg-[#003399] text-[11px] font-bold text-white">
                    <span className="text-[9px] leading-none text-[#FFCC00]">★</span>F
                  </span>
                  <input
                    value={plate}
                    onChange={(e) => setPlate(formatPlate(e.target.value))}
                    placeholder="AB-123-CD"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    inputMode="text"
                    aria-invalid={touched && !plateValid}
                    className="min-w-0 flex-1 bg-white px-4 py-3.5 text-center font-display text-xl tracking-[0.12em] text-ink outline-none placeholder:text-ink/25"
                  />
                  <span className="flex w-11 shrink-0 items-center justify-center bg-[#003399] text-[11px] font-bold text-white">
                    31
                  </span>
                </div>
                {touched && !plateValid && (
                  <span className="mt-2 block text-[13px] text-red-400">Indiquez votre plaque complète (ex. AB-123-CD).</span>
                )}
              </label>

              <div className="mt-6">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">Côté (si besoin)</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {sides.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSide((v) => (v === s ? "" : s))}
                      aria-pressed={side === s}
                      className={`rounded-xl border py-3 text-sm font-medium transition ${
                        side === s
                          ? "border-gold bg-gold/15 text-gold-light"
                          : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-6 block">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">Précisions (facultatif)</span>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  maxLength={300}
                  placeholder="Couleur, neuf ou occasion, avec ou sans capteurs…"
                  className={`${field} resize-none border-white/10`}
                />
              </label>

              <div className="mt-7 grid gap-3">
                <a
                  href={instagramDmUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onInstagram}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(45deg,#f09433,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888)] px-7 py-4 text-[15px] font-bold text-white shadow-[0_10px_30px_-10px_rgba(220,39,67,0.6)] transition hover:brightness-110"
                >
                  <Instagram className="h-5 w-5" />
                  Faire la demande sur Instagram
                </a>
                <a
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsApp}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-7 py-3.5 text-sm font-semibold text-white/75 transition hover:border-[#25D366]/50 hover:text-white"
                >
                  <WhatsApp className="h-4 w-4 text-[#25D366]" />
                  Ou sur WhatsApp
                </a>
              </div>

              {touched && !valid && (
                <p className="mt-4 text-center text-[13px] text-red-400">
                  Remplissez la pièce et la plaque pour envoyer la demande.
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={150} className="space-y-5">
            {sent ? (
              <div className="rounded-2xl border border-gold/40 bg-gold/[0.07] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink">
                    <Check className="h-5 w-5" />
                  </span>
                  <p className="font-display text-lg uppercase text-white">Message copié</p>
                </div>
                <ol className="mt-5 space-y-3 text-[15px] text-white/75">
                  <li className="flex gap-3">
                    <span className="font-display text-gold">1</span>
                    La conversation Instagram {site.instagram ? <>avec <b className="text-white">@{site.instagram}</b></> : null} s&apos;ouvre.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display text-gold">2</span>
                    Appuyez longuement dans la zone de message puis <b className="text-white">Coller</b>.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display text-gold">3</span>
                    Appuyez sur <b className="text-white">Envoyer</b> : on vous répond avec un prix.
                  </li>
                </ol>
                <button
                  type="button"
                  onClick={recopy}
                  className="mt-5 inline-flex items-center gap-2 text-sm text-gold-light underline-offset-4 hover:underline"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copié !" : "Copier à nouveau le message"}
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.08] bg-coal p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Comment ça marche</p>
                <ul className="mt-5 space-y-4">
                  {[
                    { icon: Wrench, t: "Choisissez la pièce", d: "Ou écrivez-la si elle n'est pas dans la liste." },
                    { icon: Car, t: "Indiquez votre plaque", d: "On retrouve le modèle exact de votre véhicule." },
                    { icon: Instagram, t: "Envoyez sur Instagram", d: "Le message est prêt : vous n'avez plus qu'à l'envoyer." },
                  ].map((s) => (
                    <li key={s.t} className="flex gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-light">
                        <s.icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-white">{s.t}</span>
                        <span className="block text-sm text-white/50">{s.d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-white/[0.08] bg-coal p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Aperçu du message</p>
              <div className="mt-4 rounded-2xl rounded-tr-md bg-[linear-gradient(135deg,#7638fa,#d300c5)] px-4 py-3.5 text-[14px] leading-relaxed text-white">
                <p className="whitespace-pre-line">{message}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
