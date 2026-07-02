"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type SmoothScrollLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export function SmoothScrollLink({
  href,
  className,
  children,
  onClick,
}: SmoothScrollLinkProps) {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith("#")) return;

      event.preventDefault();
      onClick?.();

      const target = document.querySelector(href);
      if (!target) return;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(target as HTMLElement, { offset: -96, duration: 1.1 });
        return;
      }

      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    },
    [href, lenis, onClick, reducedMotion],
  );

  return (
    <a className={cn(className)} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
