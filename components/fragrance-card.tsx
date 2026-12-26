import { FragranceArt } from "@/components/fragrance-art";
import type { Fragrance } from "@/data/fragrances";

type FragranceCardProps = {
  fragrance: Fragrance;
  number: number;
  isSelected: boolean;
  onSelect: () => void;
};

export function FragranceCard({
  fragrance,
  number,
  isSelected,
  onSelect,
}: FragranceCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`flex h-[430px] w-full cursor-pointer flex-col rounded-[5px] border border-ink/25 bg-stock p-2.5 text-left text-ink transition-[opacity,translate] duration-300 motion-reduce:transition-none ${
        isSelected ? "-translate-y-1.5" : "opacity-70 hover:opacity-100"
      }`}
    >
      <FragranceArt scene={fragrance.scene} />
      <span className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5">
        <span className="flex items-baseline justify-between gap-2">
          <span className="font-card text-[25px] leading-tight">
            {fragrance.name}
          </span>
          <span className="text-[15px] tabular-nums">{number}</span>
        </span>
        <span className="mt-0.5 text-[15px]">{fragrance.house}</span>
        <span className="mt-3 border-t border-ink/25 pt-3 text-[15px] leading-snug">
          {fragrance.notes.join(", ")}
        </span>
        <span className="mt-2.5 text-[16px] leading-snug">
          {fragrance.impression}
        </span>
      </span>
    </button>
  );
}
