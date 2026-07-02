"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type HeroTitleLineProps = {
  text: string;
  className?: string;
  delay?: number;
  scrambleOnHover?: boolean;
  style?: React.CSSProperties;
};

function HeroTitleLine({
  text,
  className,
  delay = 0,
  scrambleOnHover = false,
  style,
}: HeroTitleLineProps) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const runScramble = () => {
    if (!scrambleOnHover || reducedMotion) return;

    let frame = 0;
    const total = 18;

    const tick = () => {
      frame += 1;
      const progress = frame / total;
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " " || char === ".") return char;
          if (index / text.length < progress) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame < total && hoverRef.current) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
  };

  if (reducedMotion) {
    return (
      <span className={cn("hero-title-line block", className)} style={style}>
        {text}
      </span>
    );
  }

  return (
    <motion.span
      className={cn("hero-title-line block", className)}
      initial={{ opacity: 0, y: "100%" }}
      onMouseEnter={() => {
        hoverRef.current = true;
        runScramble();
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        setDisplay(text);
      }}
      style={style}
      transition={{ duration: 0.9, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {display}
    </motion.span>
  );
}

export function HeroTitle() {
  return (
    <h1 className="title-balance mt-8 max-w-[11ch] text-[clamp(72px,12vw,200px)] font-black leading-[0.84] tracking-[-0.045em]">
      <HeroTitleLine delay={300} scrambleOnHover text="WANG" />
      <HeroTitleLine className="text-primary" delay={450} scrambleOnHover text="CHENGXU." />
      <HeroTitleLine
        className="text-[0.58em] font-light text-muted-foreground"
        delay={620}
        style={{
          fontFamily:
            "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif",
        }}
        text="王成旭"
      />
    </h1>
  );
}
