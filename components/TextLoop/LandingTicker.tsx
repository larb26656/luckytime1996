"use client";

import { useEffect, useRef, useState } from "react";
import "./TextLoop.css";

const UNIT = "THINK ✦ DESIGN ✦ BUILD ✦ SHIP ✦ ";

export function LandingTicker() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLSpanElement>(null);
  const [copies, setCopies] = useState(4);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const unit = unitRef.current;
    if (!viewport || !track || !unit) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let unitWidth = 0;
    let offset = 0;
    let fling = 0;
    let hoverScale = 1;
    let hovered = false;
    let visible = true;
    let frame = 0;
    let previous = 0;
    let pointer: { id: number; x: number; time: number; velocity: number } | null = null;

    const paint = () => {
      if (unitWidth) {
        offset = ((offset % unitWidth) + unitWidth) % unitWidth;
        track.style.transform = `translate3d(${offset - unitWidth}px, 0, 0)`;
      }
    };
    const measure = () => {
      const oldWidth = unitWidth;
      unitWidth = unit.getBoundingClientRect().width;
      if (!unitWidth) return;
      if (oldWidth) offset = (offset / oldWidth) * unitWidth;
      setCopies(Math.ceil(viewport.clientWidth / unitWidth) + 2);
      if (!motion.matches) paint();
    };
    const tick = (time: number) => {
      const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      const target = hovered ? 0 : 1;
      hoverScale += (target - hoverScale) * (1 - Math.exp(-dt / (hovered ? 0.2 : 0.3)));
      if (!pointer) {
        fling *= Math.exp(-dt / 0.55);
        offset += (70 * window.innerWidth / 1200 * hoverScale + fling) * dt;
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    const updateMotion = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (motion.matches) {
        track.style.transform = "";
        fling = 0;
      } else if (visible) {
        measure();
        frame = requestAnimationFrame(tick);
      }
    };
    const enter = (event: PointerEvent) => { if (event.pointerType !== "touch") hovered = true; };
    const leave = () => { hovered = false; };
    const down = (event: PointerEvent) => {
      if (motion.matches || (event.pointerType === "mouse" && event.button !== 0)) return;
      pointer = { id: event.pointerId, x: event.clientX, time: performance.now(), velocity: 0 };
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("landing-ticker--dragging");
    };
    const move = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const now = performance.now();
      const delta = event.clientX - pointer.x;
      offset += delta;
      paint();
      pointer.velocity = pointer.velocity * 0.6 + delta / (Math.max(1, now - pointer.time) / 1000) * 0.4;
      pointer.x = event.clientX;
      pointer.time = now;
    };
    const up = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const velocity = performance.now() - pointer.time > 90 ? 0 : Math.max(-2600, Math.min(2600, pointer.velocity));
      fling = motion.matches ? 0 : velocity - 70 * window.innerWidth / 1200 * hoverScale;
      pointer = null;
      viewport.classList.remove("landing-ticker--dragging");
    };
    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    resize.observe(unit);
    let active = true;
    document.fonts.ready.then(() => { if (active) measure(); });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    intersection.observe(viewport);
    motion.addEventListener("change", updateMotion);
    viewport.addEventListener("pointerenter", enter);
    viewport.addEventListener("pointerleave", leave);
    viewport.addEventListener("pointerdown", down);
    viewport.addEventListener("pointermove", move);
    viewport.addEventListener("pointerup", up);
    viewport.addEventListener("pointercancel", up);
    measure();
    updateMotion();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", updateMotion);
      viewport.removeEventListener("pointerenter", enter);
      viewport.removeEventListener("pointerleave", leave);
      viewport.removeEventListener("pointerdown", down);
      viewport.removeEventListener("pointermove", move);
      viewport.removeEventListener("pointerup", up);
      viewport.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section aria-label="Think, design, build, ship" className="py-3 md:py-4">
      <div className="py-3">
        <div ref={viewportRef} className="landing-ticker">
          <div ref={trackRef} className="landing-ticker__track" aria-hidden="true">
            {Array.from({ length: copies }, (_, index) => (
              <span ref={index === 0 ? unitRef : undefined} className="landing-ticker__unit" key={index}>{UNIT}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
