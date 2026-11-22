import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Pricing from "@/components/Pricing";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = { title: "Tarifs — Vitre Teintées One TLS", description: "Tarifs à Toulouse : toutes les vitres teintées à 99 €, pack arrière 75 €, phares, covering et plus." };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tarifs" title="Des prix" highlight="transparents" text="Un prix fixe par prestation, avec la durée de pose." />
      <Pricing hideHeading />
      <CtaBand />
    </>
  );
}
