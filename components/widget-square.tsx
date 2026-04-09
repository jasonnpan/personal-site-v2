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
        <p className="text-[0.7rem] font-medium leading-tight text-foreground/50 md:text-xs">
          {meta}
        </p>
        <h2 className="mt-3 text-base font-semibold leading-snug tracking-tight text-foreground md:text-lg">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-foreground/65">
            {description}
          </p>
        ) : null}
      </div>
      {footer ? (
        <div className="mt-auto border-t border-foreground/10 pt-3 text-xs text-foreground/45">
          {footer}
        </div>
      ) : null}
    </article>
  );
}
