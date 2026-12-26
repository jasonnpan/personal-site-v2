"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.3 } }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        aria-label={`Open the pack of ${label}, ${count} cards`}
        className="flex h-[360px] w-[250px] cursor-pointer flex-col items-center justify-center rounded-[5px] border border-underline transition-colors hover:border-foreground"
      >
        <span className="text-[27px] font-medium leading-tight">{label}</span>
        <span className="mt-1 text-[17px] text-muted">{count} cards</span>
      </button>
    </motion.div>
  );
}
