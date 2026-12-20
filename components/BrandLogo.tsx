import Image from "next/image";

export type BrandLogoVariant = "light" | "dark";

const logoSrc: Record<BrandLogoVariant, string> = {
  dark: "/logo.svg",
  light: "/logo-light.svg",
};

export type BrandLogoProps = {
  variant?: BrandLogoVariant;
  className?: string;
  preload?: boolean;
};

export function BrandLogo({
  variant = "dark",
  className,
  preload = false,
}: BrandLogoProps) {
  return (
    <Image
      src={logoSrc[variant]}
      alt=""
      width={20}
      height={22}
      preload={preload}
      unoptimized
      className={["h-[1.375rem] w-[1.25rem] shrink-0", className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
