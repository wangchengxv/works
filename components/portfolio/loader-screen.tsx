"use client";

import { useEffect, useState } from "react";

import { usePortfolioStore } from "@/stores/portfolio-store";
import { cn } from "@/lib/utils";

type LoaderScreenProps = {
  coverImages?: string[];
};

export function LoaderScreen({ coverImages = [] }: LoaderScreenProps) {
  const loaderVisible = usePortfolioStore((state) => state.loaderVisible);
  const dismissLoader = usePortfolioStore((state) => state.dismissLoader);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (loaderVisible && reducedMotion) {
      dismissLoader();
    }
  }, [dismissLoader, loaderVisible, reducedMotion]);

  useEffect(() => {
    if (!loaderVisible || reducedMotion) return;

    let active = true;
    let loaded = 0;
    const total = Math.max(coverImages.length, 1) + 1;

    const update = () => {
      loaded += 1;
      const next = Math.min(100, Math.round((loaded / total) * 100));
      setProgress(next);
      if (next >= 100) {
        window.setTimeout(() => {
          if (active) setExiting(true);
        }, 180);
      }
    };

    void document.fonts.ready.then(update);

    coverImages.slice(0, 4).forEach((src) => {
      const image = new window.Image();
      image.onload = update;
      image.onerror = update;
      image.src = src;
    });

    return () => {
      active = false;
    };
  }, [coverImages, loaderVisible, reducedMotion]);

  useEffect(() => {
    if (!exiting) return;
    const timeout = window.setTimeout(() => dismissLoader(), 900);
    return () => window.clearTimeout(timeout);
  }, [dismissLoader, exiting]);

  if (!loaderVisible) return null;

  return (
    <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-7 bg-background">
      <div className="text-[clamp(90px,16vw,180px)] font-black tracking-[-0.06em] animate-pulse-soft">
        W<span className="text-primary">CX</span>
      </div>
      <div className="h-px w-36 bg-white/10">
        <div
          className="h-full bg-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
        正在加载作品集…
      </p>

      <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            className={cn(
              "h-full bg-background transition-transform duration-700 ease-[cubic-bezier(0.7,0,1,1)]",
              exiting && "-translate-y-full",
            )}
            key={index}
            style={{ transitionDelay: exiting ? `${index * 70}ms` : "0ms" }}
          />
        ))}
      </div>
    </div>
  );
}
