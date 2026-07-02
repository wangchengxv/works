"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

export function Spotlight() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const positionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const pointerMedia = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(pointerMedia.matches && !reducedMotion);
    sync();
    pointerMedia.addEventListener("change", sync);
    return () => pointerMedia.removeEventListener("change", sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled || resolvedTheme !== "dark") return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
    };

    const loop = () => {
      const node = ref.current;
      if (node) {
        const current = positionRef.current;
        const nextX = current.x + (mouseRef.current.x - current.x) * 0.08;
        const nextY = current.y + (mouseRef.current.y - current.y) * 0.08;
        positionRef.current = { x: nextX, y: nextY };
        node.style.background = `radial-gradient(520px circle at ${nextX}px ${nextY}px, rgba(201,168,108,0.12), transparent 65%)`;
      }
      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, [enabled, resolvedTheme]);

  if (!enabled || resolvedTheme !== "dark") return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] opacity-100 transition-opacity"
      ref={ref}
    />
  );
}
