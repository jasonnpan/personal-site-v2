import type { ReactNode } from "react";

type WidgetWideProps = {
  meta: string;
  title: string;
  description?: string;
  date?: ReactNode;
  right?: ReactNode;
  className?: string;
};

export function WidgetWide({
  meta,
  title,
  description,
  date,
  right,
  className,
}: WidgetWideProps) {
  return (
    <article
      className={[
        // Mobile: 4:1 (half the height of 2:1 at full width)
        // sm (2 cols): 4:1 → half square-tile height when spanning full row
        // lg (3 cols): 6:1 → half square-tile height when spanning full row
        "relative flex aspect-[4/1] w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm md:flex-row md:items-center md:gap-6 lg:aspect-[6/1]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {date ? (
        <div className="pointer-events-none absolute right-6 top-6 text-sm text-foreground/60 md:text-base">
          {date}
        </div>
      ) : null}

      <div className={["min-w-0 flex-1", date ? "pr-28" : ""].filter(Boolean).join(" ")}>
        <p className="text-sm font-medium leading-tight text-foreground/70 md:text-base">
          {meta}
        </p>
        <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 line-clamp-2 text-lg leading-relaxed text-foreground/80 md:line-clamp-3 md:text-xl">
            {description}
          </p>
        ) : null}
      </div>

      {right ? (
        <div className="shrink-0 text-base text-foreground/70 md:text-lg xl:text-xl">
          {right}
        </div>
      ) : null}
    </article>
  );
}

