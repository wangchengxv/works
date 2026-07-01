"use client";

import Link from "next/link";
import { Download, ExternalLink, Mouse } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type PptScrollViewerProps = {
  title: string;
  description: string;
  previewSrc: string;
  downloadHref: string;
  slideCount: number;
};

export function PptScrollViewer({
  title,
  description,
  previewSrc,
  downloadHref,
  slideCount,
}: PptScrollViewerProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="glass-panel rounded-[28px] p-6 md:p-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-primary">
            <Mouse className="size-3.5" />
            在线滚轮浏览
          </div>
          <h2 className="title-balance mt-5 max-w-[16ch] text-[clamp(30px,4vw,52px)] font-black leading-[0.98] tracking-[-0.05em]">
            {title}
          </h2>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-muted-foreground md:text-base">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={downloadHref} target="_blank">
                下载原始 PPT
                <Download className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={previewSrc} target="_blank">
                新标签打开预览
                <ExternalLink className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <aside className="glass-panel rounded-[28px] p-6">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
            浏览说明
          </p>
          <div className="mt-5 space-y-3">
            <div className="panel-soft px-4 py-4 text-sm leading-7 text-foreground/80">
              当前课件共 {slideCount} 页，支持直接用鼠标滚轮连续浏览。
            </div>
            <div className="panel-soft px-4 py-4 text-sm leading-7 text-foreground/80">
              这个页面保留了 PPT 的原始版式，适合网页端快速预览和复盘。
            </div>
            <div className="panel-soft px-4 py-4 text-sm leading-7 text-foreground/80">
              如果你后面替换新课件，只需要更新对应的静态预览资源即可继续复用这套组件。
            </div>
          </div>
        </aside>
      </div>

      <div className="panel-surface overflow-hidden p-3 md:p-4">
        <div className="panel-grid relative overflow-hidden rounded-[24px] bg-border/50">
          {!loaded ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/92 backdrop-blur-sm">
              <div className="space-y-2 text-center">
                <div className="text-sm font-medium text-foreground">正在加载 PPT 预览...</div>
                <div className="text-xs tracking-[0.08em] text-muted-foreground">
                  首次进入会先加载网页版课件资源
                </div>
              </div>
            </div>
          ) : null}

          <iframe
            className="h-[78vh] w-full bg-white"
            onLoad={() => setLoaded(true)}
            src={previewSrc}
            title={`${title} 在线预览`}
          />
        </div>
      </div>
    </div>
  );
}
