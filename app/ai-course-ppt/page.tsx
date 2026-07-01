import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileStack } from "lucide-react";

import { PptScrollViewer } from "@/components/portfolio/ppt-scroll-viewer";
import { Button } from "@/components/ui/button";

const slideCount = 49;

export const metadata: Metadata = {
  title: "AI 课程 PPT 在线浏览 | 王成旭",
  description:
    "将 AI 编程实战课 PPT 处理为可在线滚轮浏览的网页预览，适合在作品集里直接查看课件内容。",
};

export default function AiCoursePptPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground" id="main-content">
      <div className="noise-mask pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,108,0.16),transparent_28%),radial-gradient(circle_at_78%_8%,rgba(201,168,108,0.08),transparent_22%)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/72 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
          <Link
            className="interactive-focus inline-flex items-center gap-3 text-sm font-semibold tracking-[0.08em] text-muted-foreground transition-[color] hover:text-foreground"
            data-cursor="view"
            href="/ai-course-summary"
          >
            <ArrowLeft className="size-4" />
            返回课程总结
          </Link>
          <div className="text-[11px] tracking-[0.12em] text-muted-foreground">
            PPT 在线浏览
          </div>
        </div>
      </header>

      <section className="relative px-6 pb-16 pt-28 md:px-12 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:items-end">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-primary">
                <FileStack className="size-3.5" />
                AI 编程实战课
              </div>
              <h1 className="title-balance mt-8 max-w-[12ch] text-[clamp(42px,7vw,104px)] font-black leading-[0.9] tracking-[-0.05em]">
                上传后的 PPT，
                <br />
                现在可以直接在网页里滚动浏览。
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-foreground/76 md:text-lg">
                我把这份课件接成了一个独立页面，保留原始版式与内容层级，用户进入后可以像浏览长图文一样用鼠标滚轮连续查看，不需要先下载本地文件再打开。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="#viewer">
                    直接开始浏览
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/ppt/ai-coding-course/ai-coding-course-v2.pptx" target="_blank">
                    下载原文件
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <aside className="glass-panel rounded-[28px] p-6 md:p-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                预览信息
              </p>
              <div className="panel-grid mt-6 grid grid-cols-3 gap-px">
                <div className="bg-background px-4 py-4 md:py-5">
                  <div className="text-lg font-black tracking-[-0.04em] text-foreground">{slideCount}</div>
                  <div className="mt-2 text-xs leading-5 text-muted-foreground">总页数</div>
                </div>
                <div className="bg-background px-4 py-4 md:py-5">
                  <div className="text-lg font-black tracking-[-0.04em] text-foreground">滚轮</div>
                  <div className="mt-2 text-xs leading-5 text-muted-foreground">连续浏览</div>
                </div>
                <div className="bg-background px-4 py-4 md:py-5">
                  <div className="text-lg font-black tracking-[-0.04em] text-foreground">网页化</div>
                  <div className="mt-2 text-xs leading-5 text-muted-foreground">无需本地软件</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 px-6 py-16 md:px-12 md:py-20" id="viewer">
        <div className="mx-auto max-w-[1440px]">
          <PptScrollViewer
            description="课件已经接成网页预览格式，适合在桌面端直接用滚轮向下浏览；如果你后面继续补充新版本，也可以沿用同一套入口和展示组件。"
            downloadHref="/ppt/ai-coding-course/ai-coding-course-v2.pptx"
            previewSrc="/ppt/ai-coding-course/preview/Preview.html"
            slideCount={slideCount}
            title="AI 编程实战课 · 完整版 V2"
          />
        </div>
      </section>
    </main>
  );
}
