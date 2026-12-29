"use client";

import { useEffect, useRef } from "react";

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canUse =
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (!canUse) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    const render = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      dot.style.opacity = visible ? "1" : "0";
      ring.style.opacity = visible ? "" : "0";

      rafId = window.requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest(
        "a, button, input, textarea, select, [role='button'], summary"
      );
      ring.classList.toggle("is-hovering", Boolean(interactive));
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot opacity-0" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring opacity-0" />
    </>
  );
}

