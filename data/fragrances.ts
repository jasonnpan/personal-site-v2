export type Scene = "cedar" | "shore" | "tea" | "fig" | "rain";

export type Fragrance = {
  name: string;
  house: string;
  notes: string[];
  impression: string;
  scene: Scene;
};

// PLACEHOLDER: every fragrance, house and impression below is made up.
export const fragrances: Fragrance[] = [
  {
    name: "Cedar Room",
    house: "Sample House",
    notes: ["cedar", "black pepper", "vetiver"],
    impression: "Sample text. Dry and quiet, like the inside of an old closet.",
    scene: "cedar",
  },
  {
    name: "Salt Orchard",
    house: "Sample House",
    notes: ["pear", "sea salt", "driftwood"],
    impression: "Sample text. Fruit left out on a windy beach.",
    scene: "shore",
  },
  {
    name: "Paper Tea",
    house: "Sample House",
    notes: ["black tea", "bergamot", "paper"],
    impression: "Sample text. A second cup and a library book.",
    scene: "tea",
  },
  {
    name: "Night Fig",
    house: "Sample House",
    notes: ["fig leaf", "iris", "sandalwood"],
    impression: "Sample text. Green at first, then soft and late.",
    scene: "fig",
  },
  {
    name: "Warm Rain",
    house: "Sample House",
    notes: ["petrichor", "moss", "amber"],
    impression: "Sample text. Pavement ten minutes after a storm.",
    scene: "rain",
  },
];
