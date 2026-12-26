"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { FragranceCarousel } from "@/components/fragrance-carousel";
import { FragrancePack } from "@/components/fragrance-pack";
import { fragrances } from "@/data/fragrances";

export function FragranceCollection() {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {/* The fixed minimum height keeps the page still while the two swap. */}
      <div className="min-h-[560px] pt-10">
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <FragranceCarousel
              key="cards"
              fragrances={fragrances}
              onClose={() => setIsOpen(false)}
            />
          ) : (
            <FragrancePack
              key="pack"
              label="fragrances"
              count={fragrances.length}
              focusOnMount={wasOpened}
              onOpen={() => {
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
