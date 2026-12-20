"use client";

import { useSyncExternalStore } from "react";
import TextLoop from "./TextLoop";

const VIEW_W = 1200;
const PANEL_FONT = 46;
const PANEL_RIBBON = 90;
const PANEL_TRACKING = 2;

function subscribe(onStoreChange: () => void) {
  window.addEventListener("resize", onStoreChange);
  return () => window.removeEventListener("resize", onStoreChange);
}

function getViewportWidth() {
  return window.innerWidth;
}

function getServerViewportWidth() {
  return 1440;
}

function tickerSize(viewport: number) {
  const fontPx = Math.min(18, Math.max(15, viewport * 0.018));
  const ribbonPx = fontPx * (PANEL_RIBBON / PANEL_FONT);
  const fontSize = Math.round((fontPx * VIEW_W) / viewport);
  const ribbonWidth = Math.round((ribbonPx * VIEW_W) / viewport);
  const letterSpacing =
    Math.round(PANEL_TRACKING * (fontSize / PANEL_FONT) * 10) / 10;

  return {
    fontSize,
    ribbonWidth,
    letterSpacing,
    cropHeight: (ribbonWidth * viewport) / VIEW_W + 24,
  };
}

export function LandingTicker() {
  const viewport = useSyncExternalStore(
    subscribe,
    getViewportWidth,
    getServerViewportWidth,
  );
  const size = tickerSize(viewport);

  return (
    <section
      aria-label="Think, design, build, ship"
      className="relative overflow-hidden py-3 md:py-4"
    >
      <div
        className="relative overflow-hidden"
        style={{ height: size.cropHeight }}
      >
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2">
          <TextLoop
            text="THINK ✦ DESIGN ✦ BUILD ✦ SHIP"
            shape="wave"
            speed={70}
            direction="forward"
            separator="✦"
            curviness={0}
            tilt={0}
            fontSize={size.fontSize}
            fontWeight={800}
            letterSpacing={size.letterSpacing}
            uppercase
            color="#ffffff"
            ribbon
            ribbonColor="#000000"
            ribbonWidth={size.ribbonWidth}
            edgeFade={0.35}
            cross={false}
            crossColor="#9e9e9e"
            crossAngle={16}
            draggable
            scrollBoost={0}
            outline={false}
            outlineWidth={1.5}
            pauseOnHover
          />
        </div>
      </div>
    </section>
  );
}
