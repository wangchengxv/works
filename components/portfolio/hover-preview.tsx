"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type HoverPreviewState = {
  src?: string;
  gradient?: string;
  position?: string;
  title: string;
  visible: boolean;
};

const previewState: HoverPreviewState = {
  title: "",
  visible: false,
};

const listeners = new Set<(state: HoverPreviewState) => void>();

function emit(state: HoverPreviewState) {
  Object.assign(previewState, state);
  listeners.forEach((listener) => listener({ ...previewState }));
}

export function setHoverPreview(state: Partial<HoverPreviewState>) {
  emit({ ...previewState, ...state });
}

export function clearHoverPreview() {
  emit({ ...previewState, visible: false });
}

export function HoverPreviewLayer() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<HoverPreviewState>(previewState);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const positionRef = useRef({ x: 0, y: 0, rotate: 0 });

  useEffect(() => {
    const pointerMedia = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(pointerMedia.matches && !reducedMotion);
    sync();
    pointerMedia.addEventListener("change", sync);
    return () => pointerMedia.removeEventListener("change", sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const listener = (next: HoverPreviewState) => setState(next);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
    };

    const loop = () => {
      const node = imageRef.current;
      if (node) {
        const { x: targetX, y: targetY } = mouseRef.current;
        const current = positionRef.current;
        const nextX = current.x + (targetX - current.x) * 0.14;
        const nextY = current.y + (targetY - current.y) * 0.14;
        const rotate = (targetX - nextX) * 0.04;

        positionRef.current = { x: nextX, y: nextY, rotate };
        node.style.transform = `translate3d(${nextX + 28}px, ${nextY - 120}px, 0) rotate(${rotate}deg)`;
      }

      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled || !state.visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
      ref={imageRef}
    >
      <div
        className={cn(
          "relative h-[220px] w-[340px] overflow-hidden rounded-[18px] border border-border/70 bg-background shadow-glow",
          "transition-opacity duration-200",
          state.visible ? "opacity-100" : "opacity-0",
        )}
      >
        {state.src ? (
          <Image
            alt={state.title}
            className="object-cover"
            fill
            sizes="340px"
            src={state.src}
            style={{ objectPosition: state.position ?? "center" }}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: state.gradient,
              backgroundPosition: state.position ?? "center",
              backgroundSize: "cover",
            }}
          />
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-xs font-semibold tracking-[0.08em] text-white">
          {state.title}
        </div>
      </div>
    </div>
  );
}
