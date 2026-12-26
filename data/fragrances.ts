export type Fragrance = {
  name: string;
  house: string;
  notes: string[];
  /** Your own words. Left out of the card while empty. */
  impression: string;
  /** File in public/fragrances. */
  image: string;
  /** Fragrantica page. */
  href: string;
  /** Puts a star on the card. */
  favorite?: boolean;
};

export const fragrances: Fragrance[] = [
  {
    name: "Sailing Day",
    house: "Maison Margiela Replica",
    notes: ["aquatic accord", "iris", "red seaweed"],
    impression: "",
    image: "Maison_Margiela.png",
    href: "https://www.fragrantica.com/perfume/Maison-Martin-Margiela/Sailing-Day-47891.html",
  },
  {
    name: "Acqua di Giò EDT",
    house: "Giorgio Armani",
    notes: ["marine notes", "bergamot", "cedarwood"],
    impression: "",
    image: "Giorgio_Armani_-_ADG_EDT.png",
    href: "https://www.fragrantica.com/perfume/Giorgio-Armani/Acqua-di-Gio-410.html",
  },
  {
    name: "Le Beau Le Parfum",
    house: "Jean Paul Gaultier",
    notes: ["pineapple", "coconut", "tonka bean"],
    impression: "",
    image: "JPG_-_Le_Beau.png",
    href: "https://www.fragrantica.com/perfume/Jean-Paul-Gaultier/Le-Beau-Le-Parfum-72158.html",
  },
  {
    name: "Voyage",
    house: "Nautica",
    notes: ["apple", "lotus", "cedar"],
    impression: "",
    image: "Nautica_-_Voyage.png",
    href: "https://www.fragrantica.com/perfume/Nautica/Nautica-Voyage-913.html",
  },
  // The three Jo Malones share one drawing.
  {
    name: "Lime Basil & Mandarin",
    house: "Jo Malone London",
    notes: ["mandarin", "basil", "amberwood"],
    impression: "",
    image: "Jo_Malone.png",
    href: "https://www.fragrantica.com/perfume/Jo-Malone-London/Lime-Basil-Mandarin-5585.html",
  },
  {
    name: "Wood Sage & Sea Salt",
    house: "Jo Malone London",
    notes: ["ambrette seeds", "sea salt", "sage"],
    impression: "",
    image: "Jo_Malone.png",
    href: "https://www.fragrantica.com/perfume/Jo-Malone-London/Wood-Sage-Sea-Salt-25529.html",
  },
  {
    name: "Sea Salt & Bergamot",
    house: "Jo Malone London",
    notes: ["bergamot", "sea salt", "driftwood"],
    impression: "",
    image: "Jo_Malone.png",
    href: "https://www.fragrantica.com/perfume/Jo-Malone-London/Sea-Salt-Bergamot-134750.html",
  },
  {
    name: "Pour Homme",
    house: "Versace",
    notes: ["neroli", "clary sage", "amber"],
    impression: "",
    image: "Versace_-_Pour_Homme.png",
    href: "https://www.fragrantica.com/perfume/Versace/Versace-Pour-Homme-2318.html",
  },
  {
    name: "Y EDT",
    house: "Yves Saint Laurent",
    notes: ["bergamot", "lavender", "cedarwood"],
    impression: "",
    image: "YSL_-_Y_EDT.png",
    href: "https://www.fragrantica.com/perfume/Yves-Saint-Laurent/Y-Eau-de-Toilette-73440.html",
    favorite: true,
  },
  {
    name: "Philosykos",
    house: "Diptyque",
    notes: ["fig leaf", "fig wood", "black pepper"],
    impression: "",
    image: "Diptyque_-_Philosykos_EDT.png",
    href: "https://www.fragrantica.com/perfume/Diptyque/Philosykos-Eau-de-Toilette-72040.html",
  },
  {
    name: "Do Son",
    house: "Diptyque",
    notes: ["tuberose", "orange blossom", "jasmine"],
    impression: "",
    image: "Diptyque_-_Doson_EDT.png",
    href: "https://www.fragrantica.com/perfume/Diptyque/Do-Son-Eau-de-Toilette-6501.html",
    favorite: true,
  },
  {
    name: "Terre d'Hermès",
    house: "Hermès",
    notes: ["orange", "flint", "vetiver"],
    impression: "",
    image: "Hermes_-_TDH.png",
    href: "https://www.fragrantica.com/perfume/Hermes/Terre-d-Hermes-17.html",
    favorite: true,
  },
];
