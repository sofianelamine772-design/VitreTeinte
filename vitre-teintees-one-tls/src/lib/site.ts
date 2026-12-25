// Informations de l'entreprise — à modifier ici, elles sont utilisées sur tout le site.
export const site = {
  name: "DZ Auto France 31",
  shortName: "DZ Auto",
  // Ancien nom, toujours affiché sous la marque
  subName: "Vitres Teintées 31",
  tagline: "Protection · Confort · Élégance",
  city: "Toulouse",
  area: "Toulouse & Haute-Garonne (31)",
  snapchat: "AUTO-TLS31",
  snapchatUrl: "https://www.snapchat.com/add/auto-tls31",
  // TODO: nom d'utilisateur Instagram, sans « @ » (ex. "dz.autofrance31").
  // Utilisé par la demande de pièces carrosserie pour ouvrir la conversation privée.
  instagram: "",
  // Calendrier par défaut (prestations sans durée fixe, comme le ciel de toit)
  calendlyUrl: "https://calendly.com/dz-autofrance31/15-minute-clone",
  // Un événement Calendly par durée de prestation, en minutes.
  // Attention : les liens Calendly ne correspondent pas à leur durée (événements dupliqués),
  // vérifiés le 1er décembre 2026 via Calendly.
  calendlyEvents: {
    15: "https://calendly.com/dz-autofrance31/30min", // « 15 minute »
    30: "https://calendly.com/dz-autofrance31/15-minute-clone", // « 30 minute »
    45: "https://calendly.com/dz-autofrance31/30-minute-clone", // « 45 minute »
    60: "https://calendly.com/dz-autofrance31/45-minute-clone", // « 1 heure »
    90: "https://calendly.com/dz-autofrance31/1-heure-clone", // « 1 heure 30 minute »
  } as Record<number, string>,
  // Numéro WhatsApp, format international sans « + » ni espaces
  whatsapp: "33758053301",
  // TODO: renseigner les vraies coordonnées
  phone: "",
  email: "",
  address: "Toulouse (31)",
  hours: [
    { days: "Lundi – Vendredi", time: "9h00 – 19h00" },
    { days: "Samedi", time: "9h00 – 17h00" },
    { days: "Dimanche", time: "Sur rendez-vous" },
  ],
};

export const whatsappUrl = (text = "Bonjour, je souhaite un devis pour la teinte de mes vitres.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Ouvre directement la conversation Instagram (app sur mobile, instagram.com sur ordinateur).
// Instagram ne permet pas de pré-remplir le message : le texte est copié avant l'ouverture.
export const instagramDmUrl = () =>
  site.instagram ? `https://ig.me/m/${site.instagram}` : "https://www.instagram.com/direct/inbox/";

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/simulateur", label: "Simulateur" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/pieces", label: "Pièces auto" },
  { href: "/reglementation", label: "Législation" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// Lien Calendly correspondant à la durée d'une prestation
export const calendlyFor = (minutes?: number) =>
  (minutes && site.calendlyEvents[minutes]) || site.calendlyUrl;
