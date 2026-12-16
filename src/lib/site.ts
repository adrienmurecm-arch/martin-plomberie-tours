// Contenu du site. Entreprise fictive : coordonnées, prix, chiffres et avis sont inventés.
export const business = {
  name: "Martin Plomberie",
  city: "Tours",
  radiusKm: 15,
  phoneDisplay: "02 47 00 00 00",
  phoneHref: "tel:+33247000000",
  email: "contact@martin-plomberie.example",
  address: "12 rue des Tanneurs, 37000 Tours",
  siret: "000 000 000 00000",
  hours: [
    { days: "Lundi au vendredi", time: "8h00 - 18h30" },
    { days: "Samedi", time: "9h00 - 12h00" },
  ],
} as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#zone", label: "Zone" },
  { href: "#contact", label: "Contact" },
] as const;

export const communes = [
  "Tours",
  "Saint-Cyr-sur-Loire",
  "Joué-lès-Tours",
  "Saint-Pierre-des-Corps",
  "Saint-Avertin",
  "Chambray-lès-Tours",
  "La Riche",
  "Fondettes",
  "Ballan-Miré",
  "Montlouis-sur-Loire",
  "Vouvray",
  "Rochecorbon",
] as const;
