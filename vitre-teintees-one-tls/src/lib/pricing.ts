// Tarifs — à modifier ici, ils sont repris sur la page Tarifs, l'accueil et le formulaire de contact.
export type Offer = {
  name: string;
  detail?: string;
  price: number;
  duration?: string;
  promo?: boolean;
};

export const pricing: { title: string; offers: Offer[] }[] = [
  {
    title: "Vitres teintées",
    offers: [
      { name: "Toutes les vitres", detail: "Offre promo : pose complète du véhicule", price: 99, duration: "1h30", promo: true },
      {
        name: "Pack arrière",
        detail: "2 vitres arrière, 2 petites vitres latérales et le coffre",
        price: 75,
        duration: "1h",
      },
      { name: "2 vitres avant", detail: "Avec film légal", price: 39, duration: "30 min" },
      { name: "Bande pare-brise", price: 25, duration: "15 min" },
    ],
  },
  {
    title: "Phares & éclairage",
    offers: [
      { name: "Teintage des phares arrière", detail: "Les 2 phares", price: 49, duration: "45 min" },
      { name: "Rénovation des phares", detail: "Avec covering transparent, les 2 phares", price: 39, duration: "1h" },
      {
        name: "Kit xénon",
        detail: "2 phares avant, 2 antibrouillards, plafonnier intérieur et éclairage de plaque",
        price: 99,
        duration: "1h",
      },
    ],
  },
  {
    title: "Intérieur & toit",
    offers: [
      { name: "Couvre-volant alcantara", detail: "Surpiqué", price: 49, duration: "30 min" },
      { name: "Covering noir de toit", price: 99, duration: "1h" },
      { name: "Réparation tissu ciel de toit", price: 149 },
    ],
  },
];
