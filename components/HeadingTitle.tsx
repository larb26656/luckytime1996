"use client";

export type HeaddingTitleProps = {
  label: string;
};

export function HeaddingTitle({ label }: HeaddingTitleProps) {
  return (
    <div className="flex gap-1 items-center">
      <div className="h-[10px] w-[10px] bg-muted"></div>
      <p className="font-pixel text-text-label text-muted">{label}</p>
    </div>
  );
}
