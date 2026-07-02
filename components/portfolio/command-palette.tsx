"use client";

import { Command } from "cmdk";
import { MoonStar, Search, SunMedium } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { PortfolioData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  data: PortfolioData;
};

export function CommandPalette({ data }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const run = (action: () => void) => {
    action();
    setOpen(false);
  };

  return (
    <>
      <button
        className="interactive-focus hidden items-center gap-2 rounded-full border border-border/70 bg-background/55 px-3 py-1.5 text-[11px] tracking-[0.08em] text-muted-foreground transition hover:text-foreground md:inline-flex"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Search className="size-3.5" />
        <span>⌘K</span>
      </button>

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogContent className="overflow-hidden p-0">
          <Command className="bg-background">
            <div className="flex items-center border-b border-border/70 px-4">
              <Search className="mr-2 size-4 text-muted-foreground" />
              <Command.Input
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                placeholder="搜索项目、跳转区块、切换主题…"
              />
            </div>
            <Command.List className="max-h-[360px] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-sm text-muted-foreground">
                没有找到匹配项
              </Command.Empty>

              <Command.Group heading="页面">
                {[
                  { label: "首页 Hero", href: "/#hero" },
                  { label: "项目精选", href: "/#works" },
                  { label: "关于我", href: "/#about" },
                  { label: "联系我", href: "/#contact" },
                ].map((item) => (
                  <Command.Item
                    className={cn(
                      "interactive-focus cursor-pointer rounded-xl px-3 py-2.5 text-sm text-foreground/85",
                      "aria-selected:bg-secondary/70",
                    )}
                    key={item.href}
                    onSelect={() => run(() => router.push(item.href))}
                    value={item.label}
                  >
                    {item.label}
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="项目">
                {data.projects.map((project) => (
                  <Command.Item
                    className={cn(
                      "interactive-focus cursor-pointer rounded-xl px-3 py-2.5 text-sm text-foreground/85",
                      "aria-selected:bg-secondary/70",
                    )}
                    key={project.slug}
                    onSelect={() => run(() => router.push(`/projects/${project.slug}`))}
                    value={`${project.title} ${project.subtitle}`}
                  >
                    {project.title}
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="操作">
                <Command.Item
                  className="interactive-focus cursor-pointer rounded-xl px-3 py-2.5 text-sm"
                  onSelect={() =>
                    run(() => {
                      void navigator.clipboard.writeText(data.hero.email);
                      toast.success("邮箱已复制");
                    })
                  }
                  value="复制邮箱"
                >
                  复制邮箱 {data.hero.email}
                </Command.Item>
                <Command.Item
                  className="interactive-focus cursor-pointer rounded-xl px-3 py-2.5 text-sm"
                  onSelect={() => run(() => setTheme("light"))}
                  value="切换亮色主题"
                >
                  <SunMedium className="mr-2 inline size-4" />
                  切换亮色主题
                </Command.Item>
                <Command.Item
                  className="interactive-focus cursor-pointer rounded-xl px-3 py-2.5 text-sm"
                  onSelect={() => run(() => setTheme("dark"))}
                  value="切换暗色主题"
                >
                  <MoonStar className="mr-2 inline size-4" />
                  切换暗色主题
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
