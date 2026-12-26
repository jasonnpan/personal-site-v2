"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/** Fine vertical lines, like the pressed seal on a foil pack. */
const crimpClass =
  "absolute inset-x-0 h-6 border-underline bg-[repeating-linear-gradient(90deg,transparent_0_4px,var(--underline)_4px_5px,transparent_5px_8px)]";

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
        className="relative flex h-[400px] w-[250px] cursor-pointer flex-col overflow-hidden items-center justify-center px-9 text-center rounded-[5px] border border-underline transition-colors hover:border-foreground"
      >
        <span aria-hidden="true" className={`${crimpClass} top-0 border-b`} />
        <span className="text-[23px] font-medium leading-tight">{label}</span>
        <span className="mt-3 text-[15px] text-muted">{count} cards</span>
        <span aria-hidden="true" className={`${crimpClass} bottom-0 border-t`} />
      </button>
    </motion.div>
  );
}
