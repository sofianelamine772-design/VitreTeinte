import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PartsRequest from "@/components/PartsRequest";

export const metadata: Metadata = {
  title: "Pièces carrosserie",
  description: "Pare-choc, rétroviseur, phare, aile… Demandez votre pièce carrosserie auto avec votre plaque d'immatriculation, réponse sur Instagram.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Pièces carrosserie"
        title="Pièces"
        highlight="carrosserie"
        text="Pare-choc, rétro, phare, aile… Indiquez la pièce et votre plaque : on vous répond avec un prix sur Instagram."
      />
      <PartsRequest hideHeading />
    </>
  );
}
