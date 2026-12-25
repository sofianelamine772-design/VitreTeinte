import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PartsRequest from "@/components/PartsRequest";

export const metadata: Metadata = {
  title: "Pièces carrosserie",
  description: "Pare-choc, rétroviseur, phare, aile… Fourniture et montage de pièces carrosserie auto à Toulouse : demandez votre pièce avec votre plaque d'immatriculation, réponse sur WhatsApp.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Pièces carrosserie"
        title="Pièces"
        highlight="carrosserie"
        text="Pare-choc, rétro, phare, aile… On trouve la pièce et on peut aussi la monter. Indiquez-la avec votre plaque : réponse avec un prix sur WhatsApp."
      />
      <PartsRequest hideHeading />
    </>
  );
}
