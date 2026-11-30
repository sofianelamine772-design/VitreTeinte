import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import { site, whatsappUrl } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Snapchat, WhatsApp } from "@/components/Icons";

const display = Archivo({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sans = Manrope({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${site.name} — ${site.subName} à ${site.city}`,
    template: `%s — ${site.name} · ${site.subName}`,
  },
  description:
    "Pose de films solaires et vitres teintées homologués à Toulouse. Protection UV, confort thermique, intimité et élégance pour votre véhicule. Devis gratuit.",
  keywords: [
    "vitres teintées Toulouse",
    "film solaire voiture",
    "teinte vitre auto 31",
    "pose film teinté",
    "DZ Auto France 31",
    "vitres teintées 31",
    "esthétique automobile Toulouse",
  ],
  openGraph: {
    title: `${site.name} — ${site.subName} à ${site.city}`,
    siteName: site.name,
    description: "Protection · Confort · Élégance. Pose de films teintés homologués.",
    images: ["/images/dz-logo-og.png"],
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Connexions ouvertes d'avance pour accélérer l'affichage du calendrier Calendly */}
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preload" as="script" href="https://assets.calendly.com/assets/external/widget.js" />
      </head>
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />

        {/* Boutons de contact flottants */}
        <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6">
          <a
            href={site.snapchatUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Snapchat : ${site.snapchat}`}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#FFFC00] text-black shadow-lg shadow-black/40 transition hover:-translate-y-0.5"
          >
            <Snapchat className="h-6 w-6" />
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nous écrire sur WhatsApp"
            className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:-translate-y-0.5"
          >
            <WhatsApp className="h-7 w-7" />
          </a>
        </div>
      </body>
    </html>
  );
}
