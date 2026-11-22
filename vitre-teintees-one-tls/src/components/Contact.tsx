import type { ComponentType, SVGProps } from "react";
import { site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Arrow, Clock, Mail, MapPin, Phone, Snapchat, WhatsApp } from "./Icons";

const channels = [
  {
    name: "WhatsApp",
    handle: "Réponse rapide",
    href: whatsappUrl(),
    icon: WhatsApp,
    color: "bg-[#25D366] text-white",
    hover: "hover:border-[#25D366]/50",
  },
  {
    name: "Snapchat",
    handle: site.snapchat,
    href: site.snapchatUrl,
    icon: Snapchat,
    color: "bg-[#FFFC00] text-black",
    hover: "hover:border-[#FFFC00]/50",
  },
];

export default function Contact({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Contact"
            title="Parlons de"
            highlight="votre projet"
            text="Écrivez-nous sur WhatsApp ou Snapchat : devis gratuit et réponse rapide."
          />
        )}

        <Reveal className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((c) => (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-coal p-5 transition-colors ${c.hover}`}
              >
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${c.color}`}>
                  <c.icon className="h-7 w-7" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-white">{c.name}</span>
                  <span className="block truncate text-sm text-white/50">{c.handle}</span>
                </span>
                <Arrow className="h-4 w-4 shrink-0 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>

          <div className="border-gold-gradient grid gap-8 rounded-2xl p-6 sm:grid-cols-2 sm:p-8">
            <div className="space-y-6">
              <Info icon={MapPin} label="Zone d'intervention" value={site.area} />
              {site.phone && (
                <Info icon={Phone} label="Téléphone" value={site.phone} href={`tel:${site.phone.replace(/\s/g, "")}`} />
              )}
              {site.email && <Info icon={Mail} label="E-mail" value={site.email} href={`mailto:${site.email}`} />}
            </div>
            <div className="flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Horaires</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {site.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-4 text-white/75">
                      <span>{h.days}</span>
                      <span className="text-white/50">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Info({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</p>
        <p className="mt-1 text-white/85">{value}</p>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="flex gap-4 transition hover:opacity-80">
      {content}
    </a>
  ) : (
    <div className="flex gap-4">{content}</div>
  );
}
