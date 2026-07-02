"use client";

import { useEffect, useState } from "react";

export function NavStatus() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const sync = () => setTime(formatter.format(new Date()));
    sync();

    const timer = window.setInterval(sync, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hidden items-center gap-4 text-[11px] tracking-[0.1em] text-muted-foreground lg:flex">
      <span>HANGZHOU {time}</span>
      <span className="inline-flex items-center gap-2">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        OPEN TO WORK
      </span>
    </div>
  );
}
