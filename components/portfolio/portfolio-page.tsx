"use client";

import {
  ArrowUpRight,
  Mail,
  MoonStar,
  Phone,
  SunMedium,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import {
  startTransition,
  useDeferredValue,
  useEffect,
  useRef,
  useState,
} from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";

import { Reveal } from "@/components/portfolio/reveal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  getPortfolioData,
  type PortfolioData,
  type ProjectCategory,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { usePortfolioStore } from "@/stores/portfolio-store";

const filters: Array<{ label: string; value: ProjectCategory | "all" }> = [
  { label: "全部", value: "all" },
  { label: "AI应用", value: "ai" },
  { label: "物联网", value: "iot" },
  { label: "全栈开发", value: "fullstack" },
  { label: "硬件设计", value: "hardware" },
];

const contactFormSchema = z.object({
  name: z.string().min(2, "请填写称呼"),
  email: z.string().email("请输入正确邮箱"),
  message: z.string().min(10, "至少写 10 个字，让我知道你想聊什么"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function PortfolioPage() {
  const { data } = useQuery({
    queryKey: ["portfolio"],
    queryFn: getPortfolioData,
  });

  return (
    <>
      <LoaderScreen />
      {data ? <PortfolioSurface data={data} /> : null}
    </>
  );
}

function PortfolioSurface({ data }: { data: PortfolioData }) {
  const {
    selectedCategory,
    setSelectedCategory,
    isContactOpen,
    setContactOpen,
    isAudioPlaying,
    setAudioPlaying,
  } = usePortfolioStore();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const deferredCategory = useDeferredValue(selectedCategory);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const categoryParam = searchParams.get("category");

  const filteredProjects =
    deferredCategory === "all"
      ? data.projects
      : data.projects.filter((project) => project.category === deferredCategory);

  useEffect(() => {
    const nextCategory: ProjectCategory | "all" = filters.some(
      (item) => item.value === categoryParam,
    )
      ? (categoryParam as ProjectCategory | "all")
      : "all";

    if (nextCategory !== selectedCategory) {
      setSelectedCategory(nextCategory);
    }
  }, [categoryParam, selectedCategory, setSelectedCategory]);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
      setIsScrolled(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    setAudioPlaying(!audio.paused);

    const syncPlayingState = () => setAudioPlaying(!audio.paused);

    audio.addEventListener("play", syncPlayingState);
    audio.addEventListener("pause", syncPlayingState);

    return () => {
      audio.removeEventListener("play", syncPlayingState);
      audio.removeEventListener("pause", syncPlayingState);
    };
  }, [setAudioPlaying]);

  const handleAudioToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
      return;
    }

    audio.pause();
    setAudioPlaying(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <audio ref={audioRef} loop preload="auto" src="/audio/tea-loop.mp3" />
      <div
        className="fixed left-0 top-0 z-[90] h-0.5 bg-primary transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-[padding,background-color,border-color,backdrop-filter] duration-500 md:px-12",
          isScrolled &&
            "border-b border-border/70 bg-background/85 py-4 backdrop-blur-2xl",
        )}
      >
        <a
          className="interactive-focus text-[22px] font-bold tracking-[0.04em] text-foreground"
          href="#hero"
        >
          W<span className="text-primary">CX</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {[
            { label: "项目", href: "#works" },
            { label: "关于", href: "#about" },
            { label: "联系", href: "#contact" },
          ].map((link) => (
            <a
              key={link.href}
              className="interactive-focus text-xs font-medium tracking-[0.08em] text-muted-foreground transition-[color] hover:text-foreground"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <ThemeDock />
      </nav>

      <main id="main-content">
        <section
          className="relative flex min-h-screen scroll-mt-24 flex-col justify-end overflow-hidden px-6 pb-16 pt-24 md:px-12 md:pb-20"
          id="hero"
        >
          <div className="noise-mask absolute inset-0 opacity-[0.05]" />
          <div className="relative z-10">
            <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground [animation-delay:200ms] [animation-fill-mode:both]">
              {data.hero.range}
            </p>

            <h1 className="title-balance mt-8 max-w-[11ch] text-[clamp(72px,12vw,200px)] font-black leading-[0.84] tracking-[-0.045em]">
              <span className="hero-title-line block animate-slide-up [animation-delay:300ms] [animation-fill-mode:both]">
                WANG
              </span>
              <span className="hero-title-line block animate-slide-up text-primary [animation-delay:450ms] [animation-fill-mode:both]">
                CHENGXU.
              </span>
              <span
                className="hero-title-line block animate-slide-up text-[0.58em] font-light text-muted-foreground [animation-delay:620ms] [animation-fill-mode:both]"
                style={{
                  fontFamily:
                    "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif",
                }}
              >
                王成旭
              </span>
            </h1>

            <div className="mt-14 flex flex-col gap-9 opacity-0 [animation:fade-up_0.9s_cubic-bezier(0.16,1,0.3,1)_0.95s_forwards] md:flex-row md:items-end md:justify-between">
              <p className="max-w-[29rem] whitespace-pre-line text-sm leading-7 text-muted-foreground md:text-[15px]">
                {data.hero.description}
              </p>

              <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                <Button asChild className="min-w-[10.5rem]" size="lg">
                  <a href="#works">
                    查看项目
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
                <Button asChild className="min-w-[10.5rem] bg-background/45 text-foreground/86" size="lg" variant="outline">
                  <Link href="/ai-course-summary">
                    AI课程总结
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

        </section>

        <section className="scroll-mt-24 border-t border-border/70 px-6 py-24 md:px-12" id="works">
          <div className="mb-10 flex items-end justify-between">
            <Reveal>
              <div>
                <SectionLabel>精选项目</SectionLabel>
                <h2 className="title-balance text-[clamp(36px,5vw,64px)] font-bold tracking-[-0.04em]">
                  项目精选
                </h2>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="text-5xl font-black tracking-[-0.05em] text-foreground/10 md:text-7xl">
                {String(filteredProjects.length).padStart(2, "0")}
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <div className="mb-12 flex flex-wrap gap-2.5">
              {filters.map((filter) => {
                const active = filter.value === selectedCategory;
                return (
                  <button
                    key={filter.value}
                    aria-pressed={active}
                    className={cn(
                      "interactive-focus rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.06em] transition-[background-color,border-color,color]",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-transparent text-muted-foreground hover:border-foreground/20 hover:text-foreground",
                    )}
                    onClick={() => {
                      startTransition(() => {
                        setSelectedCategory(filter.value);

                        const params = new URLSearchParams(searchParams.toString());
                        if (filter.value === "all") {
                          params.delete("category");
                        } else {
                          params.set("category", filter.value);
                        }

                        const query = params.toString();
                        router.replace(query ? `${pathname}?${query}` : pathname, {
                          scroll: false,
                        });
                      });
                    }}
                    type="button"
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 border-l border-t border-border/70 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProjects.map((project, index) => (
              <Reveal
                className="border-b border-r border-border/70"
                delay={index * 50}
                key={project.slug}
              >
                <Link
                  className="group relative flex h-full flex-col px-5 pb-7 pt-7 text-left transition-[background-color] duration-500 hover:bg-foreground/[0.022] md:px-6"
                  data-cursor="view"
                  href={`/projects/${project.slug}`}
                >
                  <span className="text-5xl font-black leading-none tracking-[-0.05em] text-foreground/[0.13] transition-[color] duration-500 group-hover:text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ArrowUpRight className="absolute right-5 top-7 size-4 -translate-x-1 text-foreground/30 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />

                  <div className="mt-5 aspect-[16/10] overflow-hidden rounded-[10px] border border-border/70 bg-foreground/[0.02]">
                    <div
                      className="h-full w-full scale-100 opacity-90 transition-[transform,opacity] duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
                      style={{
                        backgroundImage: project.coverImage
                          ? `url('${project.coverImage}')`
                          : project.coverGradient,
                        backgroundPosition: project.coverPosition ?? "center",
                        backgroundSize: "cover",
                      }}
                    />
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug tracking-[-0.01em] text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-muted-foreground">
                    {project.subtitle} · {project.year}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        className="rounded-full bg-foreground/5 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="scroll-mt-24 border-t border-border/70 px-6 py-24 md:px-12" id="about">
          <Reveal>
            <SectionLabel>关于我</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="title-balance text-[clamp(36px,5vw,64px)] font-bold tracking-[-0.04em]">
              关于我
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-20">
            <div className="space-y-6">
              {data.about.paragraphs.map((paragraph, index) => (
                <Reveal delay={index * 90} key={paragraph}>
                  <p className="text-base leading-8 text-foreground/80 md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div>
              {data.about.skillGroups.map((group, index) => (
                <Reveal className="mb-10 last:mb-0" delay={index * 90} key={group.label}>
                  <p className="mb-4 text-[11px] tracking-[0.12em] text-muted-foreground">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        className="rounded-full border border-border/80 px-4 py-1.5 text-sm font-medium text-foreground/75 transition hover:border-primary hover:text-primary"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}

              <Reveal delay={260}>
                <div className="panel-grid mt-10 grid grid-cols-2 gap-px bg-border/80">
                  {data.about.stats.map((stat) => (
                    <div
                      className="bg-background p-5 md:p-6"
                      key={`${stat.label}-${stat.value}`}
                    >
                      <CounterStat {...stat} />
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 border-t border-border/70 px-6 py-24 md:px-12" id="contact">
          <Reveal>
            <SectionLabel>联系合作</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="title-balance text-[clamp(36px,5vw,64px)] font-bold tracking-[-0.04em]">
              联系我
            </h2>
          </Reveal>

          <div className="mt-16 flex flex-col gap-12 border-b border-border/70 pb-16 md:flex-row md:items-end md:justify-between">
            <Reveal delay={120}>
              <a
                className="interactive-focus block text-[clamp(40px,7vw,100px)] font-black leading-none tracking-[-0.05em] transition-[color] hover:text-primary"
                href={`mailto:${data.hero.email}`}
              >
                {data.hero.email.split("@")[0]}
                <br />@{data.hero.email.split("@")[1]}
              </a>
            </Reveal>

            <Reveal delay={220}>
              <div className="flex flex-col items-start gap-4 md:items-end">
                {data.contactLinks.map((link) => (
                  <a
                    className="interactive-focus inline-flex items-center gap-3 text-sm font-medium tracking-[0.04em] text-muted-foreground transition-[color] hover:text-foreground"
                    href={link.href}
                    key={link.label}
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}

                <Button
                  className="mt-2"
                  data-cursor="view"
                  onClick={() => setContactOpen(true)}
                  variant="outline"
                >
                  <Mail className="size-4" />
                  留言给我
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-3 px-6 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <p>© 2019–2026 王成旭 · Wang Chengxu</p>
        <p>嵌入式 / AI / 前端 开发工程师</p>
      </footer>

      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <button
          aria-label={isAudioPlaying ? "关闭背景音乐" : "播放背景音乐"}
          className="interactive-focus glass-panel flex size-11 items-center justify-center rounded-full text-muted-foreground transition-[color,background-color,border-color] hover:text-foreground"
          data-cursor="view"
          onClick={() => void handleAudioToggle()}
          type="button"
        >
          {isAudioPlaying ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
        </button>
      </div>
      <ContactDialog
        email={data.hero.email}
        onOpenChange={setContactOpen}
        open={isContactOpen}
        phone={data.hero.phone}
      />
    </div>
  );
}

function LoaderScreen() {
  const loaderVisible = usePortfolioStore((state) => state.loaderVisible);
  const dismissLoader = usePortfolioStore((state) => state.dismissLoader);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (loaderVisible && reducedMotion) {
      dismissLoader();
    }
  }, [dismissLoader, loaderVisible, reducedMotion]);

  useEffect(() => {
    if (!loaderVisible || reducedMotion) return;

    const timer = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(100, value + Math.random() * 10 + 6);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setExiting(true), 250);
        }
        return next;
      });
    }, 70);

    return () => window.clearInterval(timer);
  }, [loaderVisible, reducedMotion]);

  useEffect(() => {
    if (!exiting) return;
    const timeout = window.setTimeout(() => dismissLoader(), 850);
    return () => window.clearTimeout(timeout);
  }, [dismissLoader, exiting]);

  if (!loaderVisible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[120] flex flex-col items-center justify-center gap-7 bg-background transition-transform duration-700 ease-[cubic-bezier(0.7,0,1,1)]",
        exiting && "-translate-y-full",
      )}
    >
      <div className="text-[clamp(90px,16vw,180px)] font-black tracking-[-0.06em] animate-pulse-soft">
        W<span className="text-primary">CX</span>
      </div>
      <div className="h-px w-36 bg-white/10">
        <div className="h-full bg-primary transition-[width] duration-75" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
        正在加载作品集…
      </p>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-4 text-[11px] font-medium tracking-[0.12em] text-primary">
      <span className="h-px w-10 bg-primary" />
      {children}
    </div>
  );
}

function CounterStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const duration = 1200;
        const start = performance.now();

        const animate = (time: number) => {
          const progress = Math.min(1, (time - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <div className="text-4xl font-black tracking-[-0.04em] md:text-[40px]">
        {displayValue}
        <span className="text-primary">{suffix}</span>
      </div>
      <p className="mt-2 text-xs tracking-[0.06em] text-muted-foreground">{label}</p>
    </div>
  );
}

function ThemeDock() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="glass-panel flex items-center gap-1 rounded-full bg-background/55 p-1">
      <button
        aria-label="切换到亮色"
        className={cn(
          "interactive-focus flex size-9 items-center justify-center rounded-full transition-[background-color,color]",
          resolvedTheme === "light"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
        data-cursor="view"
        onClick={() => setTheme("light")}
        type="button"
      >
        <SunMedium className="size-4" />
      </button>
      <button
        aria-label="切换到暗色"
        className={cn(
          "interactive-focus flex size-9 items-center justify-center rounded-full transition-[background-color,color]",
          resolvedTheme === "dark"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
        data-cursor="view"
        onClick={() => setTheme("dark")}
        type="button"
      >
        <MoonStar className="size-4" />
      </button>
    </div>
  );
}

function ContactDialog({
  open,
  onOpenChange,
  email,
  phone,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  phone: string;
}) {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success("留言已记录", {
      description: `收到来自 ${values.name} 的留言草稿。当前站点还没有接入后端，这份消息已在本地验证通过。`,
    });
    form.reset();
    onOpenChange(false);
  });

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="w-[min(720px,94vw)]">
        <div className="space-y-3">
          <p className="text-[11px] tracking-[0.12em] text-primary">留言表单</p>
          <h3 className="text-3xl font-black tracking-[-0.04em]">聊聊项目、岗位或合作</h3>
          <p className="text-sm leading-7 text-muted-foreground">
            你可以直接发邮件到 {email}，也可以先把需求留在这里。
            我会先把你的想法和合作方向整理成清晰线索，也为后续接入真实后端预留顺滑接口。
          </p>
        </div>

        <div className="panel-soft grid gap-3 bg-secondary/35 p-5 text-sm text-secondary-foreground md:grid-cols-2">
          <div className="flex items-center gap-3">
            <Mail className="size-4 text-primary" />
            <span>{email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="size-4 text-primary" />
            <span>{phone}</span>
          </div>
        </div>

        <form className="space-y-4" onSubmit={(event) => void onSubmit(event)}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="name">
                称呼
              </label>
              <Input autoComplete="name" id="name" placeholder="怎么称呼你…" {...form.register("name")} />
              {form.formState.errors.name ? (
                <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">
                邮箱
              </label>
              <Input
                autoCapitalize="none"
                autoComplete="email"
                id="email"
                inputMode="email"
                placeholder="name@example.com…"
                spellCheck={false}
                type="email"
                {...form.register("email")}
              />
              {form.formState.errors.email ? (
                <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="message">
              需求概述
            </label>
            <Textarea
              autoComplete="off"
              id="message"
              placeholder="比如：我想把作品集再偏招聘向一些，或补一套中文简历联动模块…"
              {...form.register("message")}
            />
            {form.formState.errors.message ? (
              <p className="text-sm text-red-500">{form.formState.errors.message.message}</p>
            ) : null}
          </div>
          <Button className="w-full md:w-auto" data-cursor="view" disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "发送中…" : "发送留言"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
