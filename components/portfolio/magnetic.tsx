"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onMouseMove={(event) => {
        const node = ref.current;
        if (!node) return;

        const rect = node.getBoundingClientRect();
        const offsetX = event.clientX - (rect.left + rect.width / 2);
        const offsetY = event.clientY - (rect.top + rect.height / 2);

        x.set(offsetX * strength);
        y.set(offsetY * strength);
      }}
      ref={ref}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}
