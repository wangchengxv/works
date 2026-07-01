"use client";

import NextImage, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

 import poster285 from "@/public/images/projects/poster-285.png";
 import poster289 from "@/public/images/projects/poster-289.png";
 import poster868 from "@/public/images/projects/poster-868.png";

type Slide = {
  image: StaticImageData;
  title: string;
  description: string;
  tag: string;
};

const slides: Slide[] = [
  {
    image: poster285,
    title: "开源硬件经验图 · 方法拆解版",
    description: "用更统一的主题占位视觉，把开源硬件项目从方案、供电、代码到项目闭环重新整理成适合展示的图像素材。",
    tag: "硬件方法论",
  },
  {
    image: poster289,
    title: "开源硬件经验图 · 实战复盘版",
    description: "把硬件实物、系统框图、注意事项与文档能力组合在同一张图里，适合做案例页的辅助展示。",
    tag: "项目复盘",
  },
  {
    image: poster868,
    title: "Vibe Coding 经验图 · 全流程版",
    description: "从文档先行、前后端开发、AI 辅助模式到个人迭代管理，形成更完整的 Vibe Coding 方法论展示。",
    tag: "Vibe Coding",
  },
];

const AUTO_PLAY_MS = 4500;

export function CoursePosterCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") {
      return true;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTO_PLAY_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [prefersReducedMotion]);

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_340px]">
      <div className="panel-surface overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_top,rgba(201,168,108,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0.08))]">
          {slides.map((slide, index) => (
            <div
              aria-hidden={index !== activeIndex}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              key={slide.title}
            >
              <NextImage
                alt={slide.title}
                className="object-contain p-4 md:p-8"
                fill
                priority={index === 0}
                sizes="(min-width: 1280px) 70vw, 100vw"
                src={slide.image}
              />
            </div>
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
            <div className="glass-panel max-w-xl rounded-[24px] px-4 py-3 md:px-5">
              <p className="text-[11px] font-semibold tracking-[0.08em] text-primary">
                {activeSlide.tag}
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-[-0.03em] text-foreground md:text-2xl">
                {activeSlide.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {activeSlide.description}
              </p>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                aria-label="上一张图"
                className="interactive-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/78 text-foreground transition-[background-color,border-color,color] hover:border-primary/40 hover:bg-card"
                onClick={goToPrevious}
                type="button"
              >
                <ChevronLeft className="size-4.5" />
              </button>
              <button
                aria-label="下一张图"
                className="interactive-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/78 text-foreground transition-[background-color,border-color,color] hover:border-primary/40 hover:bg-card"
                onClick={goToNext}
                type="button"
              >
                <ChevronRight className="size-4.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-[28px] p-5 md:p-6">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-primary">
          图集导览
        </p>
        <div className="mt-5 space-y-3">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                aria-pressed={isActive}
                className={`interactive-focus panel-soft block w-full px-4 py-4 text-left transition-[border-color,background-color,color,transform] ${
                  isActive
                    ? "border-primary/35 bg-primary/[0.08] text-foreground"
                    : "text-muted-foreground hover:border-border/80 hover:bg-card/70 hover:text-foreground"
                }`}
                key={slide.title}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.08em] text-primary">
                      0{index + 1}
                    </p>
                    <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-current">
                      {slide.title}
                    </p>
                  </div>
                  <span className="text-sm text-primary/70">{isActive ? "当前" : "查看"}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-5">
          <div className="flex items-center gap-2 md:hidden">
            <button
              aria-label="上一张图"
              className="interactive-focus inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/78 text-foreground transition-[background-color,border-color,color] hover:border-primary/40 hover:bg-card"
              onClick={goToPrevious}
              type="button"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              aria-label="下一张图"
              className="interactive-focus inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/78 text-foreground transition-[background-color,border-color,color] hover:border-primary/40 hover:bg-card"
              onClick={goToNext}
              type="button"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            第 {activeIndex + 1} / {slides.length} 张
          </p>
          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-[width,background-color] ${
                  index === activeIndex ? "w-6 bg-primary" : "w-2 bg-border"
                }`}
                key={slide.title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
