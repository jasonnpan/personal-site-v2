import type { ReactNode } from "react";

type WidgetSquareProps = {
  /** e.g. "Projects · Design Spells" */
  meta: string;
  title: string;
  description?: string;
  footer?: ReactNode;
  className?: string;
};

export function WidgetSquare({
  meta,
  title,
  description,
  footer,
  className,
}: WidgetSquareProps) {
  return (
    <article
      className={[
        "flex aspect-square w-full flex-col rounded-2xl border border-foreground/10 bg-background p-5 shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="min-h-0 flex-1">
        <p className="text-sm font-medium leading-tight text-foreground/70 md:text-base">
          {meta}
        </p>
        <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 line-clamp-4 text-lg leading-relaxed text-foreground/80">
            {description}
          </p>
        ) : null}
      </div>
      {footer ? (
        <div className="mt-auto border-t border-foreground/10 pt-3 text-base text-foreground/60">
          {footer}
        </div>
      ) : null}
    </article>
  );
}
