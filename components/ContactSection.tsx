import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactEnter } from "@/components/ContactEnter";

export function ContactSection() {
  return (
    <ContactEnter
      id="contact"
      aria-label="Let's connect"
      className="w-full scroll-mt-24 overflow-x-clip bg-canvas"
    >
      <div className="relative mx-auto w-full max-w-[90rem] overflow-x-clip">
        <div
          aria-hidden="true"
          className="connect-hand-left pointer-events-none absolute top-20 left-0 hidden aspect-[578/442] w-[min(33%,calc((100%-27rem)/2))] xl:block min-[1400px]:w-[min(36%,calc((100%-24rem)/2+1rem))]"
        >
          <Image
            src="/ascii-hand-left.webp"
            alt=""
            width={1000}
            height={470}
            unoptimized
            className="absolute top-0 left-0 h-[80.5%] w-[112%] max-w-none"
          />
        </div>
        <div
          aria-hidden="true"
          className="connect-hand-right pointer-events-none absolute top-50 right-0 hidden aspect-[574/369] w-[min(33%,calc((100%-26rem)/2))] xl:block"
        >
          <Image
            src="/ascii-hand-right.webp"
            alt=""
            width={1000}
            height={470}
            unoptimized
            className="absolute top-0 right-0 h-full w-[107%] max-w-none"
          />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-content flex-col items-center px-6 pt-16 pb-16 md:px-8 md:pt-20 md:pb-20 xl:min-h-[42rem] xl:pt-52 xl:pb-28 [@media(max-height:32rem)]:pt-10">
          <h2 className="text-display font-display mb-5">Let&apos;s connect</h2>
          <p className="text-body text-muted mb-8 xl:mb-24 [@media(max-height:32rem)]:mb-6">
            Let&apos;s see what we can build together.
          </p>
          <div
            aria-hidden="true"
            className="pointer-events-none -mx-6 mb-8 flex w-[calc(100%+3rem)] items-end justify-between md:-mx-8 md:w-[calc(100%+4rem)] xl:hidden"
          >
            <Image
              src="/ascii-hand-left.webp"
              alt=""
              width={1000}
              height={470}
              unoptimized
              className="connect-hand-left h-auto w-[min(42vw,11rem)] md:w-[min(34vw,16rem)]"
            />
            <Image
              src="/ascii-hand-right.webp"
              alt=""
              width={1000}
              height={470}
              unoptimized
              className="connect-hand-right relative top-10 h-auto w-[min(42vw,11rem)] md:w-[min(34vw,16rem)]"
            />
          </div>
          <Button href="mailto:larb26656@gmail.com">Say hello</Button>
        </div>
      </div>
      <noscript>
        <style>{`.connect-hand-left,.connect-hand-right{transform:none;animation:none}`}</style>
      </noscript>
    </ContactEnter>
  );
}
