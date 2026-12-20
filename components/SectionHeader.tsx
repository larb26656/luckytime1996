import type { ReactNode } from "react";
import { HeaddingTitle } from "@/components/HeadingTitle";

export type SectionHeaderProps = {
  label: string;
  action?: ReactNode;
};

export function SectionHeader({ label, action }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <HeaddingTitle label={label} />
      {action}
    </div>
  );
}
