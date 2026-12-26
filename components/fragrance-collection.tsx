"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { FragranceCarousel } from "@/components/fragrance-carousel";
import { FragrancePack } from "@/components/fragrance-pack";
import { fragrances } from "@/data/fragrances";

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function FragranceCollection() {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const [cards, setCards] = useState(fragrances);

  return (
    <MotionConfig reducedMotion="user">
      {/* The fixed minimum height keeps the page still while the two swap. */}
      <div className="min-h-[520px] pt-10">
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <FragranceCarousel
              key="cards"
              fragrances={cards}
              onClose={() => setIsOpen(false)}
            />
          ) : (
            <FragrancePack
              key="pack"
              label="My Fragrance Collection"
              count={fragrances.length}
              focusOnMount={wasOpened}
              onOpen={() => {
                setCards(shuffle(fragrances));
                setWasOpened(true);
                setIsOpen(true);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
