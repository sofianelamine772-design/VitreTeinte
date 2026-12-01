import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Booking from "@/components/Booking";

export const metadata: Metadata = { title: "Réservation", description: "Réservez votre pose de vitres teintées en ligne." };

export default async function Page({ searchParams }: { searchParams: Promise<{ prestation?: string }> }) {
  const { prestation } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Réservation" title="Réservez" highlight="votre créneau" text="Choisissez un horaire, confirmation immédiate." />
      <div className="bg-coal pt-12 sm:pt-16" />
      <Booking hideHeading offerId={prestation} />
    </>
  );
}
