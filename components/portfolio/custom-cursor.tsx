"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(false);
  const labelRef = useRef("");
  const visibleRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const pointerMedia = window.matchMedia("(pointer: fine)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(pointerMedia.matches && !motionMedia.matches);

    sync();
    pointerMedia.addEventListener("change", sync);
    motionMedia.addEventListener("change", sync);

    return () => {
      pointerMedia.removeEventListener("change", sync);
      motionMedia.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("custom-cursor-enabled", enabled);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let started = false;
    let frame = 0;

    const move = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!started) {
        ringX = mouseX;
        ringY = mouseY;
        started = true;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const interactiveTarget = target?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select, summary, label",
      );
      const nextLabel = cursorTarget?.dataset.cursor === "view" ? "VIEW" : "";
      const nextActive = Boolean(interactiveTarget);

      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }

      if (activeRef.current !== nextActive) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }
    };

    const hideCursor = () => {
      visibleRef.current = false;
      labelRef.current = "";
      activeRef.current = false;
      setVisible(false);
      setLabel("");
      setActive(false);
    };

    const loop = () => {
      if (!started) {
        frame = window.requestAnimationFrame(loop);
        return;
      }

      const deltaX = mouseX - ringX;
      const deltaY = mouseY - ringY;
      const distance = Math.hypot(deltaX, deltaY);
      const easing = distance > 160 ? 0.62 : distance > 64 ? 0.48 : 0.36;

      ringX += deltaX * easing;
      ringY += deltaY * easing;

      if (Math.abs(deltaX) < 0.1) ringX = mouseX;
      if (Math.abs(deltaY) < 0.1) ringY = mouseY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[110] flex size-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground opacity-0 transition-[width,height,background-color,opacity,color] duration-200 will-change-transform",
          visible && "opacity-100",
          active && "bg-primary",
          label && "size-14 bg-foreground text-background",
        )}
        ref={dotRef}
      >
        <span
          className={cn(
            "scale-0 text-[9px] font-bold tracking-[0.08em] opacity-0 transition",
            label && "scale-100 opacity-100",
          )}
        >
          {label}
        </span>
      </div>
      <div
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[109] size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/30 opacity-0 transition-[width,height,background-color,border-color,opacity] duration-200 will-change-transform",
          visible && "opacity-100",
          active && "size-16 border-primary bg-primary/10",
          label && "size-[72px] border-foreground/15",
        )}
        ref={ringRef}
      />
    </>
  );
}
