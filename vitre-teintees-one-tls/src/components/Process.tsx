import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Award, Clock, Eye, Shield } from "./Icons";

const perks = [
  { icon: Award, title: "Films premium", text: "Films carbone et céramique de grandes marques, couleur stable dans le temps." },
  { icon: Shield, title: "Pose garantie", text: "Garantie contre les bulles, le décollement et la décoloration." },
  { icon: Clock, title: "Rapide", text: "Votre véhicule prêt en quelques heures, sur rendez-vous." },
  { icon: Eye, title: "Intimité", text: "Vos passagers et vos affaires à l'abri des regards." },
];


export default function Process() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading eyebrow={`Pourquoi ${site.name}`} title="L'exigence" highlight="du détail" />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="h-full">
              <div className="h-full bg-ink p-6 text-center sm:p-8">
                <p.icon className="mx-auto h-9 w-9 text-gold" />
                <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
