import Image from "next/image";
import { BrandLogo } from "@/components/BrandLogo";

const socialLinks = [
  { label: "Github", href: "https://github.com/larb26656" },
  { label: "Linkedin", href: "#" },
  { label: "X", href: "#" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="mt-auto scroll-mt-24">
      <div className="overflow-x-clip bg-canvas pt-8 pb-10 md:pt-10 md:pb-14">
        <Image
          src="/footer-hand.png"
          alt=""
          width={464}
          height={351}
          unoptimized
          className="ml-auto h-auto w-[min(92vw,464px)]"
        />
      </div>

      <div className="bg-ink text-canvas">
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-6 py-5 md:h-16 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-0">
          <p className="flex items-center gap-2 font-pixel text-label text-canvas">
            <BrandLogo variant="light" />
            2026 Luckytime1996 - Based in Bangkok
          </p>

          <ul className="flex items-center gap-5">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1 font-pixel text-label text-canvas transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
