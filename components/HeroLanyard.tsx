"use client";

import { useSyncExternalStore } from "react";
import Lanyard from "@/components/Lanyard/Lanyard";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return true;
}

export function HeroLanyard() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    getDesktopSnapshot,
    getServerSnapshot,
  );

  return (
    <div className="relative mx-auto h-[520px] lg:h-[400px] w-full lg:w-[320px] lg:mx-0">
      <div className="absolute inset-0 z-10 -inset-x-120 lg:-top-24 lg:-bottom-20">
        <Lanyard
          frontImage="/card-front.png"
          backImage="/card-back.png"
          cardColor="#fbfaf6"
          strapColor="#111111"
          finish="matte"
          strapLength={0.6}
          size={0.5}
        />
      </div>
    </div>
  );
}
