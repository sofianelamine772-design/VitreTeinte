// Tarifs — à modifier ici, ils sont repris sur la page Tarifs, l'accueil et la réservation.
// « minutes » choisit le calendrier Calendly de la bonne durée (voir calendlyEvents dans site.ts).
export type Offer = {
  id: string;
  name: string;
  detail?: string;
  price: number;
  duration?: string;
  minutes?: number;
  promo?: boolean;
};

export const pricing: { title: string; offers: Offer[] }[] = [
  {
    title: "Vitres teintées",
    offers: [
      {
        id: "toutes-les-vitres",
        name: "Toutes les vitres",
        detail: "Offre promo : pose complète du véhicule",
        price: 99,
        duration: "1h30",
        minutes: 90,
        promo: true,
      },
      {
        id: "pack-arriere",
        name: "Pack arrière",
        detail: "2 vitres arrière, 2 petites vitres latérales et le coffre",
        price: 75,
        duration: "1h",
        minutes: 60,
      },
      { id: "vitres-avant", name: "2 vitres avant", detail: "Avec film légal", price: 39, duration: "30 min", minutes: 30 },
      { id: "bande-pare-brise", name: "Bande pare-brise", price: 25, duration: "15 min", minutes: 15 },
    ],
  },
  {
    title: "Phares & éclairage",
    offers: [
      {
        id: "phares-arriere",
        name: "Teintage des phares arrière",
        detail: "Les 2 phares",
        price: 49,
        duration: "45 min",
        minutes: 45,
      },
      {
        id: "renovation-phares",
        name: "Rénovation des phares",
        detail: "Avec covering transparent, les 2 phares",
        price: 39,
        duration: "1h",
        minutes: 60,
      },
      {
        id: "kit-xenon",
        name: "Kit xénon",
        detail: "2 phares avant, 2 antibrouillards, plafonnier intérieur et éclairage de plaque",
        price: 99,
        duration: "1h",
        minutes: 60,
      },
    ],
  },
  {
    title: "Intérieur & toit",
    offers: [
      {
        id: "couvre-volant",
        name: "Couvre-volant alcantara",
        detail: "Surpiqué",
        price: 49,
        duration: "30 min",
        minutes: 30,
      },
      { id: "covering-toit", name: "Covering noir de toit", price: 99, duration: "1h", minutes: 60 },
      { id: "ciel-de-toit", name: "Réparation tissu ciel de toit", price: 149 },
    ],
  },
];

export const allOffers = pricing.flatMap((g) => g.offers);
export const findOffer = (id?: string) => allOffers.find((o) => o.id === id);
