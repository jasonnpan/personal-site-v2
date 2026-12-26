"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { Bottle } from "@/components/fragrance-art";

const WIDTH = 250;
const HEIGHT = 360;
const TEAR = 46;

/** Points of a zigzag edge running left to right. */
function zigzag(y: number, depth: number, step: number) {
  const points: string[] = [];
  for (let i = 0; i * step <= WIDTH; i++) {
    points.push(`${i * step},${i % 2 ? y + depth : y}`);
  }
  return points;
}

const topEdge = zigzag(0, 5, 5);
const bottomEdge = zigzag(HEIGHT - 5, 5, 5).reverse();
const tearEdge = zigzag(TEAR, 3, 12.5);

const strip = [...topEdge, ...[...tearEdge].reverse()].join(" ");
const body = [...tearEdge, ...bottomEdge].join(" ");

function Crimp({ y }: { y: number }) {
  return (
    <path
      d={Array.from({ length: 24 }, (_, i) => `M${10 + i * 10} ${y}v18`).join("")}
      stroke="#456266"
      strokeWidth="1.5"
    />
  );
}

const rays = Array.from({ length: 12 }, (_, i) => {
  const point = (turn: number) => {
    const angle = turn * Math.PI * 2;
    return `${(125 + Math.cos(angle) * 220).toFixed(1)} ${(166 + Math.sin(angle) * 220).toFixed(1)}`;
  };
  return `M125 166L${point(i / 12)}L${point((i + 0.5) / 12)}Z`;
}).join("");

const packVariants: Variants = {
  away: { opacity: 0 },
  sealed: { opacity: 1, transition: { duration: 0.3 } },
  open: { opacity: 0, transition: { delay: 0.75, duration: 0.25 } },
};

const stripVariants: Variants = {
  sealed: { x: 0, y: 0, rotate: 0, opacity: 1 },
  open: {
    x: 46,
    y: -34,
    rotate: 11,
    opacity: 0,
    transition: { duration: 0.6, ease: "easeOut", opacity: { delay: 0.3, duration: 0.3 } },
  },
};

const cardsVariants: Variants = {
  sealed: { y: 0 },
  open: { y: -36, transition: { delay: 0.25, duration: 0.5, ease: "easeOut" } },
};

type FragrancePackProps = {
  label: string;
  count: number;
  focusOnMount: boolean;
  onOpen: () => void;
};

export function FragrancePack({
  label,
  count,
  focusOnMount,
  onOpen,
}: FragrancePackProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (focusOnMount) buttonRef.current?.focus({ preventScroll: true });
  }, [focusOnMount]);

  return (
    <motion.div
      className="column"
      variants={packVariants}
      initial="away"
      animate="sealed"
      exit="open"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        aria-label={`Open the pack of ${label}, ${count} cards`}
        className="group block cursor-pointer"
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          width={WIDTH}
          height={HEIGHT}
          aria-hidden="true"
          className="overflow-visible transition-transform duration-300 group-hover:-rotate-1 motion-reduce:transition-none"
        >
          <defs>
            <clipPath id="pack-panel">
              <rect x="20" y="66" width="210" height="200" />
            </clipPath>
          </defs>

          <motion.g variants={cardsVariants}>
            <rect x="22" y="58" width="206" height="280" fill="#d9cfb8" stroke="#38322d" strokeWidth="1.5" />
            <rect x="18" y="62" width="206" height="280" fill="#f1ebdc" stroke="#38322d" strokeWidth="1.5" />
          </motion.g>

          <polygon points={body} fill="#5d7b7e" />
          <Crimp y={332} />

          <g clipPath="url(#pack-panel)">
            <rect x="20" y="66" width="210" height="200" fill="#e6d3a0" />
            <path d={rays} fill="#d9bd7a" />
            <rect x="20" y="226" width="210" height="40" fill="#b9786a" />
            <Bottle shape="round" x={125} y={236} scale={1.45} liquid="#8fa79b" />
          </g>
          <rect x="20" y="66" width="210" height="200" fill="none" stroke="#38322d" strokeWidth="2" />

          <rect x="8" y="246" width="234" height="46" fill="#f1ebdc" stroke="#38322d" strokeWidth="2" />
          <text
            x="125"
            y="277"
            textAnchor="middle"
            fontSize="29"
            fill="#38322d"
            className="font-card"
          >
            {label}
          </text>
          <text x="125" y="316" textAnchor="middle" fontSize="14" fill="#f1ebdc">
            {count} picture cards
          </text>

          <motion.g variants={stripVariants}>
            <polygon points={strip} fill="#5d7b7e" />
            <Crimp y={12} />
          </motion.g>
        </svg>
      </button>
    </motion.div>
  );
}
