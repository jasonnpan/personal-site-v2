import Image from "next/image";
import type { Fragrance } from "@/data/fragrances";

type FragranceCardProps = {
  fragrance: Fragrance;
  isSelected: boolean;
  onSelect: () => void;
};

export function FragranceCard({
  fragrance,
  isSelected,
  onSelect,
}: FragranceCardProps) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-[5px] border bg-background transition-[opacity,translate,border-color] duration-300 motion-reduce:transition-none ${
        isSelected
          ? "-translate-y-1.5 border-foreground"
          : "border-underline opacity-70 hover:opacity-100"
      }`}
    >
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={onSelect}
        className="flex w-full flex-1 cursor-pointer flex-col px-4 text-left"
      >
        {fragrance.favorite ? (
          <span
            role="img"
            aria-label="Current favorite"
            className="absolute right-5 top-5 text-[19px] leading-none text-star"
          >
            ★
          </span>
        ) : null}
        <Image
          src={`/fragrances/${fragrance.image}`}
          alt=""
          width={230}
          height={230}
          loading="eager"
          className="w-full"
        />
        <span className="text-[19px] font-medium leading-tight">
          {fragrance.name}
        </span>
        <span className="mt-0.5 text-[15px] text-text">{fragrance.house}</span>
        <span className="mt-3 text-[15px] leading-snug text-muted">
          {fragrance.notes.join(", ")}
        </span>
        {fragrance.impression ? (
          <span className="mt-2.5 text-[16px] leading-snug text-text">
            {fragrance.impression}
          </span>
        ) : null}
      </button>
      <a
        href={fragrance.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${fragrance.name} on Fragrantica (opens in a new tab)`}
        className="mx-4 mb-4 mt-3 self-start text-[15px] underline decoration-underline decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
      >
        Fragrantica
      </a>
    </div>
  );
}
