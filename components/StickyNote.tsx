import type { CSSProperties, ReactNode } from "react";

export type StickyNoteColor = "yellow" | "sage" | "blue" | "peach" | "cream";

const colorClassName: Record<StickyNoteColor, string> = {
  yellow: "bg-note-yellow",
  sage: "bg-note-sage",
  blue: "bg-note-blue",
  peach: "bg-note-peach",
  cream: "bg-note-cream",
};

const headerClassName: Record<StickyNoteColor, string> = {
  yellow: "bg-note-yellow-dark",
  sage: "bg-note-sage-dark",
  blue: "bg-note-blue-dark",
  peach: "bg-note-peach-dark",
  cream: "bg-note-cream-dark",
};

export type StickyNoteProps = {
  color: StickyNoteColor;
  label: string;
  children: ReactNode;
  rotate?: number;
  className?: string;
};

export function StickyNote({
  color,
  label,
  children,
  rotate = 0,
  className,
}: StickyNoteProps) {
  const style: CSSProperties | undefined =
    rotate === 0 ? undefined : { transform: `rotate(${rotate}deg)` };

  return (
    <article
      className={[
        "flex h-[121px] w-[178px] flex-col rounded-[2px] shadow-[1px_2px_4px_rgba(0,0,0,0.12)]",
        colorClassName[color],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      <div className={`h-[20px] w-full ${headerClassName[color]}`} />
      <div className="px-3 py-2">
        <p className="font-sans text-xs uppercase leading-4 text-muted">{label}</p>
        <div className="mt-1.5 font-sans text-base font-bold leading-5 whitespace-pre-line text-ink">
          {children}
        </div>
      </div>
    </article>
  );
}
