"use client";

import { cn } from "@/lib/utils";

type EmailFillLinkProps = {
  email: string;
  className?: string;
};

export function EmailFillLink({ email, className }: EmailFillLinkProps) {
  const [local, domain] = email.split("@");

  return (
    <a
      className={cn(
        "interactive-focus email-fill-link block text-[clamp(40px,7vw,100px)] font-black leading-none tracking-[-0.05em]",
        className,
      )}
      href={`mailto:${email}`}
    >
      {local}
      <br />@{domain}
    </a>
  );
}
