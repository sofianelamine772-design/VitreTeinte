"use client";

import { useState, type MouseEvent } from "react";
import { site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Car, Check, Nut, WhatsApp, Wrench } from "./Icons";

// Type de demande : pièce de carrosserie ou autre pièce auto
const kinds = [
  { id: "Carrosserie", placeholder: "Ex. pare-choc avant" },
  { id: "Pièce", placeholder: "Ex. phare avant gauche" },
] as const;

const sides = ["Gauche", "Droite", "Les deux"] as const;

// Met en forme une plaque SIV au fil de la frappe : AB123CD → AB-123-CD.
// Les autres formats (anciennes plaques, étrangères) sont laissés tels quels.
function formatPlate(value: string) {
  const raw = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const siv = raw.match(/^([A-Z]{2})(\d{0,3})([A-Z]{0,2})$/);
  if (siv) return [siv[1], siv[2], siv[3]].filter(Boolean).join("-");
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9 -]/g, "")
    .slice(0, 12);
}

const plateOk = (plate: string) => {
  const raw = plate.replace(/[^A-Z0-9]/g, "");
  return (
    /^[A-Z]{2}-\d{3}-[A-Z]{2}$/.test(plate) ||
    (!/^[A-Z]{2}\d{0,3}[A-Z]{0,2}$/.test(raw) && raw.length >= 5)
  );
};

export default function PartsRequest({
  hideHeading = false,
}: {
  hideHeading?: boolean;
}) {
  const [kind, setKind] = useState<(typeof kinds)[number]["id"]>("Carrosserie");
  const [part, setPart] = useState("");
  const [plate, setPlate] = useState("");
  const [side, setSide] = useState<string>("");
  const [details, setDetails] = useState("");
  const [touched, setTouched] = useState(false);

  const partOk = part.trim().length >= 2;
  const plateValid = plateOk(plate);
  const valid = partOk && plateValid;

  const message = [
    `Bonjour ${site.name} 👋`,
    "Je fais une demande de pièce :",
    "",
    `🧩 Type : ${kind}`,
    `🔧 Pièce : ${part.trim() || "…"}`,
    `🚗 Immatriculation : ${plate || "…"}`,
    ...(side ? [`↔️ Côté : ${side}`] : []),
    ...(details.trim() ? [`📝 Précisions : ${details.trim()}`] : []),
    "",
    "Pouvez-vous me faire un prix et me dire le délai ? Merci !",
  ].join("\n");

  // WhatsApp ouvre la conversation avec le message déjà écrit : il ne reste qu'à envoyer
  const onSend = (e: MouseEvent<HTMLAnchorElement>) => {
    setTouched(true);
    if (!valid) e.preventDefault();
  };

  const field =
    "mt-2 w-full rounded-xl border bg-ink/70 px-4 py-3.5 text-[16px] text-white outline-none transition placeholder:text-white/30 focus:border-gold/60 focus:ring-2 focus:ring-gold/20";

  return (
    <section
      id="pieces"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[50rem] max-w-full -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(212,166,74,0.08)_0%,transparent_65%)]" />
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Pièces carrosserie"
            title="La pièce qu'il vous faut,"
            highlight="on la trouve"
            text="Pare-choc, rétro, phare, aile… On trouve la pièce et on peut aussi la monter. Indiquez la pièce et votre plaque : on vous répond avec un prix sur WhatsApp."
          />
        )}

        <div className="space-y-6">
          <Reveal>
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="border-gold-gradient relative rounded-2xl bg-coal p-5 sm:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Votre demande
              </p>

              <div className="mt-5">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Type de demande <span className="text-gold">*</span>
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Type de demande">
                  {kinds.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      role="radio"
                      aria-checked={kind === k.id}
                      onClick={() => setKind(k.id)}
                      className={`rounded-xl border py-3.5 text-[15px] font-semibold transition ${
                        kind === k.id
                          ? "border-gold bg-gold/15 text-gold-light"
                          : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {k.id}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-6 block">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Pièce recherchée <span className="text-gold">*</span>
                </span>
                <input
                  value={part}
                  onChange={(e) => setPart(e.target.value)}
                  placeholder={kinds.find((k) => k.id === kind)?.placeholder}
                  autoComplete="off"
                  maxLength={80}
                  aria-invalid={touched && !partOk}
                  className={`${field} ${touched && !partOk ? "border-red-500/70" : "border-white/10"}`}
                />
              </label>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Plaque d&apos;immatriculation{" "}
                    <span className="text-gold">*</span>
                  </span>
                  <div
                    className={`mt-2 flex overflow-hidden rounded-xl border bg-white transition focus-within:ring-2 focus-within:ring-gold/30 ${
                      touched && !plateValid
                        ? "border-red-500"
                        : "border-white/10"
                    }`}
                  >
                    <span className="flex w-11 shrink-0 flex-col items-center justify-center bg-[#003399] text-[11px] font-bold text-white">
                      <span className="text-[9px] leading-none text-[#FFCC00]">
                        ★
                      </span>
                      F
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
                      className="w-0 min-w-0 flex-1 bg-white px-4 py-3.5 text-center font-display text-xl tracking-[0.12em] text-ink outline-none placeholder:text-ink/25"
                    />
                    <span className="flex w-11 shrink-0 items-center justify-center bg-[#003399] text-[11px] font-bold text-white">
                      31
                    </span>
                  </div>
                  {touched && !plateValid && (
                    <span className="mt-2 block text-[13px] text-red-400">
                      Indiquez votre plaque complète (ex. AB-123-CD).
                    </span>
                  )}
                </label>

                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Côté (si besoin)
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {sides.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSide((v) => (v === s ? "" : s))}
                        aria-pressed={side === s}
                        className={`rounded-xl border py-3.5 text-sm font-medium transition md:py-[1.15rem] ${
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
              </div>

              <label className="mt-6 block">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Précisions (facultatif)
                </span>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  maxLength={300}
                  placeholder="Couleur, neuf ou occasion, avec ou sans capteurs…"
                  className={`${field} resize-none border-white/10`}
                />
              </label>

              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onSend}
                className="mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-[15px] font-bold text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)] transition hover:brightness-110"
              >
                <WhatsApp className="h-5 w-5" />
                Faire la demande sur WhatsApp
              </a>

              {touched && !valid && (
                <p className="mt-4 text-center text-[13px] text-red-400">
                  Remplissez la pièce et la plaque pour envoyer la demande.
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={60}>
            <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[linear-gradient(110deg,rgba(212,166,74,0.14),rgba(212,166,74,0.03)_60%)] p-5 sm:flex sm:items-center sm:gap-6 sm:p-7">
              <div className="flex items-center gap-4 sm:flex-1">
                <span className="bg-gold grid h-12 w-12 shrink-0 place-items-center rounded-xl text-ink">
                  <Nut className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-lg uppercase text-white sm:text-xl">
                    Montage des pièces
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                    On trouve votre pièce et on peut aussi la monter sur votre véhicule.
                  </p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75 sm:mt-0 sm:shrink-0 sm:flex-col">
                {["Pièce fournie et posée", "Travail soigné"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-gold-light" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Comment ça marche
            </p>
            <ol className="grid gap-3 sm:grid-cols-3 sm:gap-4">
              {[
                {
                  icon: Wrench,
                  t: "Choisissez la pièce",
                  d: "Ou écrivez-la si elle n'est pas dans la liste.",
                },
                {
                  icon: Car,
                  t: "Indiquez votre plaque",
                  d: "On retrouve le modèle exact de votre véhicule.",
                },
                {
                  icon: WhatsApp,
                  t: "Envoyez sur WhatsApp",
                  d: "Le message est déjà écrit : il ne reste qu'à appuyer sur Envoyer.",
                },
              ].map((s, i) => (
                <li
                  key={s.t}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-coal p-5 sm:flex-col sm:gap-3 sm:p-6"
                >
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-light">
                    <s.icon className="h-5 w-5" />
                    <span className="bg-gold absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold text-ink">
                      {i + 1}
                    </span>
                  </span>
                  <span>
                    <span className="block font-semibold text-white">
                      {s.t}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-white/50">
                      {s.d}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
