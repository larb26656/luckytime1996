"use client";

import Image from "next/image";
import { useState } from "react";
import Lanyard from "@/components/Lanyard/Lanyard";

const FLOATS = [
  {
    id: "human",
    label: "HUMAN.EXE",
    className: "right-[82%] top-[39%]",
  },
  {
    id: "focus",
    label: "FOCUS",
    className: "left-[94%] top-[59%]",
  },
  {
    id: "sticker",
    label: "",
    className: "left-[84%] top-[-12%] w-[34%]",
  },
] as const;

export function HeroLanyard() {
  const [still, setStill] = useState(false);

  return (
    <div className="relative order-first mx-auto h-[420px] w-full lg:order-last lg:mx-0 lg:h-[400px] lg:w-[320px]">
      <div className="absolute -inset-x-120 -top-8 z-10 h-[552px] md:-top-16 md:h-[584px] lg:-top-24 lg:h-[576px]">
        <Lanyard
          frontImage="/card-front.png"
          backImage="/card-back.png"
          cardColor="#ffffff"
          strapColor="#111111"
          finish="matte"
          strapLength={0.6}
          size={0.5}
          onStillChange={setStill}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-visible"
      >
        <div className="absolute left-1/2 top-[142px] h-[276px] w-[196px] -translate-x-1/2 md:top-[120px] md:h-[288px] md:w-[205px] lg:top-[84px]">
          {FLOATS.map((item) => (
            <div
              key={item.id}
              className={[
                "absolute",
                "transition-[opacity,filter] duration-300 ease-out motion-reduce:transition-none",
                still ? "opacity-100 blur-none" : "opacity-0 blur-md",
                item.className,
              ].join(" ")}
            >
              {item.id === "sticker" ? (
                <Image
                  src="/clover.png"
                  alt=""
                  width={67}
                  height={67}
                  className="h-auto w-full"
                />
              ) : (
                <span className="inline-flex h-[26px] items-center gap-1 rounded-full border border-ink bg-canvas px-3 font-pixel text-[12px] leading-none whitespace-nowrap text-ink">
                  <span className="text-[9px] leading-none">✦</span>
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
