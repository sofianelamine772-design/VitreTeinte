import Image from "next/image";
import SectionHeading from "./SectionHeading";

const photos = [
  { src: "/images/realisation-1.avif", alt: "SUV Audi blanc avec vitres arrière teintées" },
  { src: "/images/realisation-2.avif", alt: "Audi A3 grise avec vitres arrière teintées" },
  { src: "/images/realisation-3.avif", alt: "Porsche Cayenne blanc avec vitres arrière teintées" },
  { src: "/images/realisation-4.avif", alt: "Toyota Corolla blanche avec vitres arrière teintées" },
];

function Card({ src, alt, hidden }: { src: string; alt: string; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="relative w-[62vw] max-w-[280px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-coal sm:w-[280px]"
    >
      <Image
        src={src}
        alt={hidden ? "" : alt}
        width={900}
        height={1600}
        sizes="280px"
        className="h-auto w-full"
        draggable={false}
      />
    </li>
  );
}

export default function Realisations() {
  return (
    <section id="realisations" className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Nos réalisations"
          title="Posées dans"
          highlight="notre atelier"
          text="Quelques véhicules passés entre nos mains à Toulouse."
        />
      </div>

      {/* Défilement continu : la liste est doublée pour boucler sans coupure */}
      <div className="marquee relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max gap-5 px-2.5">
          {photos.map((p) => (
            <Card key={p.src} {...p} />
          ))}
          {photos.map((p) => (
            <Card key={`b-${p.src}`} {...p} hidden />
          ))}
          {photos.map((p) => (
            <Card key={`c-${p.src}`} {...p} hidden />
          ))}
          {photos.map((p) => (
            <Card key={`d-${p.src}`} {...p} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
