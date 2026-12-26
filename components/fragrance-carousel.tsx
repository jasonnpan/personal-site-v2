"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { FragranceCard } from "@/components/fragrance-card";
import type { Fragrance } from "@/data/fragrances";

type FragranceCarouselProps = {
  fragrances: Fragrance[];
  onClose: () => void;
};

const controlClass =
  "cursor-pointer py-2 underline decoration-underline decoration-1 underline-offset-4 transition-colors hover:decoration-foreground disabled:cursor-default disabled:text-muted/60 disabled:no-underline";

export function FragranceCarousel({
  fragrances,
  onClose,
}: FragranceCarouselProps) {
  const [selected, setSelected] = useState(0);
  const regionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const settleTimer = useRef<number | undefined>(undefined);

  // The pack button that had focus is gone, so carry focus over to the cards.
  useEffect(() => {
    regionRef.current?.focus({ preventScroll: true });
    return () => window.clearTimeout(settleTimer.current);
  }, []);

  /** Distance between the left edges of two neighbouring cards. */
  function cardStride() {
    const [first, second] = Array.from(railRef.current?.children ?? []);
    if (!(first instanceof HTMLElement && second instanceof HTMLElement)) return 0;
    return second.offsetLeft - first.offsetLeft;
  }

  function select(index: number) {
    const next = Math.min(Math.max(index, 0), fragrances.length - 1);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setSelected(next);
    railRef.current?.scrollTo({
      left: next * cardStride(),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  // After a swipe settles, select whichever card it landed on.
  function handleScroll() {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const stride = cardStride();
      if (!railRef.current || !stride) return;
      const index = Math.round(railRef.current.scrollLeft / stride);
      setSelected(Math.min(Math.max(index, 0), fragrances.length - 1));
    }, 120);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") select(selected + 1);
    else if (event.key === "ArrowLeft") select(selected - 1);
    else if (event.key === "Escape") onClose();
    else return;
    event.preventDefault();
  }

  return (
    <motion.div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Fragrance cards"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="outline-none"
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <ul ref={railRef} onScroll={handleScroll} className="card-rail py-3">
        {fragrances.map((fragrance, index) => (
          <motion.li
            key={fragrance.name}
            className="w-(--card) shrink-0 snap-start"
            style={{ zIndex: fragrances.length - index }}
            // Cards start as one stack, then deal out to the right.
            initial={{ x: `${index * -104}%`, y: 16, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              opacity: { duration: 0.2 },
            }}
          >
            <FragranceCard
              fragrance={fragrance}
              isSelected={index === selected}
              onSelect={() => select(index)}
            />
          </motion.li>
        ))}
      </ul>

      <p className="column mt-3 flex items-center gap-2 text-[15px] text-muted">
        <span aria-hidden="true" className="text-star">
          ★
        </span>
        Current favorite
      </p>

      <div className="column -mb-2 mt-2 flex items-center gap-x-5 text-[16px]">
        <button
          type="button"
          className={controlClass}
          disabled={selected === 0}
          onClick={() => select(selected - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className={controlClass}
          disabled={selected === fragrances.length - 1}
          onClick={() => select(selected + 1)}
        >
          Next
        </button>
        <p aria-live="polite" className="text-[15px] tabular-nums text-muted">
          <span className="sr-only">{fragrances[selected].name}, card </span>
          {selected + 1} of {fragrances.length}
        </p>
        <button
          type="button"
          className={`${controlClass} ml-auto`}
          onClick={onClose}
        >
          Open More Packs
        </button>
      </div>
    </motion.div>
  );
}
