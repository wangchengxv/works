"use client";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type SkillMarqueeProps = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export function SkillMarquee({ items, reverse = false, className }: SkillMarqueeProps) {
  const reducedMotion = useReducedMotion();
  const doubled = [...items, ...items];

  if (reducedMotion) {
    return (
      <div className={cn("flex flex-wrap gap-2", className)}>
        {items.map((item) => (
          <span
            className="rounded-full border border-border/80 px-4 py-1.5 text-sm font-medium text-foreground/75"
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("marquee-mask overflow-hidden", className)}>
      <div className={cn("marquee-track flex w-max gap-2", reverse && "marquee-reverse")}>
        {doubled.map((item, index) => (
          <span
            className="rounded-full border border-border/80 px-4 py-1.5 text-sm font-medium text-foreground/75 transition hover:border-primary hover:text-primary"
            key={`${item}-${index}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

type SkillMarqueeGroupProps = {
  groups: Array<{ label: string; items: string[] }>;
};

export function SkillMarqueeGroup({ groups }: SkillMarqueeGroupProps) {
  const allItems = groups.flatMap((group) => group.items);
  const firstRow = allItems.filter((_, index) => index % 2 === 0);
  const secondRow = allItems.filter((_, index) => index % 2 === 1);

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <p className="text-[11px] tracking-[0.12em] text-muted-foreground" key={group.label}>
          {group.label}
        </p>
      ))}
      <div className="space-y-3">
        <SkillMarquee items={firstRow.length ? firstRow : allItems} />
        <SkillMarquee items={secondRow.length ? secondRow : allItems} reverse />
      </div>
    </div>
  );
}
