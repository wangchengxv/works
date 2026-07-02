import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ProjectLightboxImage } from "@/components/portfolio/project-lightbox-image";
import { getProjectCoverTransitionName } from "@/lib/view-transitions";
import { Button } from "@/components/ui/button";
import {
  getPortfolioData,
  type Project,
  type ProjectVersion,
} from "@/lib/portfolio-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getUniqueGallery(images: Array<string | undefined>) {
  return [...new Set(images.filter((item): item is string => Boolean(item)))];
}

function getProjectGallery(project: Project) {
  return getUniqueGallery([project.coverImage, ...(project.gallery ?? [])]);
}

function getVersionGallery(version: ProjectVersion) {
  return getUniqueGallery([version.coverImage, ...version.gallery]);
}

async function getProjectBySlug(slug: string) {
  const data = await getPortfolioData();
  return data.projects.find((item) => item.slug === slug) ?? null;
}

export async function generateStaticParams() {
  const data = await getPortfolioData();
  return data.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "项目详情 | 王成旭",
    };
  }

  return {
    title: `${project.title} | 王成旭`,
    description: project.summary,
  };
}

function ProjectPageShell({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-background text-foreground"
      id="main-content"
    >
      <div className="noise-mask pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,108,0.16),transparent_28%),radial-gradient(circle_at_80%_8%,rgba(201,168,108,0.08),transparent_20%)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/72 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
          <Link
            className="interactive-focus inline-flex items-center gap-3 text-sm font-semibold tracking-[0.08em] text-muted-foreground transition-[color] hover:text-foreground"
            data-cursor="view"
            href="/"
          >
            <ArrowLeft className="size-4" />
            返回首页
          </Link>
          <div className="text-[11px] tracking-[0.12em] text-muted-foreground">
            项目详情
          </div>
        </div>
      </header>

      {children}

      <section className="border-t border-border/70 px-6 py-16 md:px-12">
        <div className="panel-surface mx-auto flex max-w-[1440px] flex-col gap-6 bg-card/35 p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              下一步
            </p>
            <h2 className="title-balance mt-4 text-[clamp(30px,4vw,54px)] font-bold leading-[1.02] tracking-[-0.05em]">
              返回首页，继续查看其他项目。
            </h2>
          </div>
          <Button asChild data-cursor="view" size="lg">
            <Link href="/#works">
              查看更多项目
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}

function ProjectHero({
  project,
}: Readonly<{
  project: Project;
}>) {
  return (
    <section className="relative px-6 pb-16 pt-28 md:px-12 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-9 xl:grid-cols-[minmax(0,1.18fr)_380px] xl:items-end">
          <div>
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-primary">
                {project.year}
              </span>
              {project.tags.map((tag) => (
                <span
                  className="rounded-full border border-border/80 px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-muted-foreground"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="title-balance mt-8 max-w-4xl text-[clamp(42px,7vw,108px)] font-black leading-[0.9] tracking-[-0.05em]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-primary">{project.subtitle}</p>
            <p className="mt-8 max-w-4xl text-base leading-8 text-foreground/76 md:text-lg">
              {project.detail.intro}
            </p>
          </div>

          <aside className="glass-panel rounded-[28px] p-6 md:p-7">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              我的角色
            </p>
            <p className="mt-4 text-2xl font-bold tracking-[-0.04em]">
              {project.detail.role}
            </p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{project.summary}</p>

            <div className="panel-grid mt-7 grid grid-cols-3 gap-px">
              {project.detail.metrics.map((metric) => (
                <div className="bg-background px-4 py-4 md:py-5" key={metric.label}>
                  <div className="text-lg font-black tracking-[-0.04em] text-foreground">
                    {metric.value}
                  </div>
                  <div className="mt-2 text-xs leading-5 text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function OverviewPanel({
  project,
  imageSrc,
  imageAlt,
  summary,
  deliverables,
  heading = "项目概览",
  title = "这次合作里，我重点解决了什么问题？",
  coverTransitionName,
}: Readonly<{
  project: Project;
  imageSrc?: string;
  imageAlt?: string;
  summary: string;
  deliverables: string[];
  heading?: string;
  title?: string;
  coverTransitionName?: string;
}>) {
  return (
    <section className="px-6 pb-4 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="panel-surface overflow-hidden">
          {imageSrc ? (
            <div className="grid gap-px bg-border/70 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
              <div className="bg-background p-4 md:p-5">
                <ProjectLightboxImage
                  alt={imageAlt ?? project.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 960px"
                  src={imageSrc}
                  variant="hero"
                  viewTransitionName={coverTransitionName}
                />
              </div>
              <div className="bg-background p-6 md:p-7">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                  {heading}
                </p>
                <h2 className="title-balance mt-5 max-w-[14ch] text-[clamp(28px,3vw,44px)] font-bold leading-[1.02] tracking-[-0.04em]">
                  {title}
                </h2>
                <p className="mt-5 text-sm leading-8 text-muted-foreground md:text-[15px]">
                  {summary}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {deliverables.map((item) => (
                    <span
                      className="rounded-full border border-border/80 bg-secondary/35 px-4 py-2 text-sm text-secondary-foreground"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div
              className="flex min-h-[420px] items-end p-8 md:p-12"
              style={{ background: project.coverGradient ?? project.accent }}
            >
              <div className="max-w-3xl">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-white/70">
                  项目封面
                </p>
                <h2 className="title-balance mt-4 text-[clamp(32px,5vw,66px)] font-black leading-[0.95] tracking-[-0.05em] text-white">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
                  {summary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function DeliverablesTimelineSection({
  deliverables,
  stack,
  timeline,
}: Readonly<{
  deliverables: string[];
  stack?: string[];
  timeline: Project["detail"]["timeline"];
}>) {
  return (
    <section className="border-t border-border/70 px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-9 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-7">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              交付内容
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {deliverables.map((item) => (
                <span
                  className="rounded-full border border-border/80 px-4 py-2 text-sm text-foreground/78"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {stack?.length ? (
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                技术栈
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span
                    className="rounded-full border border-primary/20 bg-primary/8 px-4 py-2 text-sm text-primary"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="panel-grid grid gap-px md:grid-cols-3">
          {timeline.map((item) => (
            <div className="bg-background p-5 md:p-6" key={item.label}>
              <div className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                阶段 {item.label}
              </div>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NarrativeSections({
  project,
  sections,
  outcomes,
  heading = "项目过程",
  title = "不只展示结果，也把项目为什么这样推进讲清楚。",
}: Readonly<{
  project: Project;
  sections: Project["detail"]["sections"];
  outcomes: string[];
  heading?: string;
  title?: string;
}>) {
  return (
    <section className="border-t border-border/70 px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
            {heading}
          </p>
          <h2 className="title-balance mt-4 max-w-[18ch] text-[clamp(32px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.05em]">
            {title}
          </h2>
        </div>

        <div className="mt-11 space-y-9">
          {sections.map((section) => {
            const hasImage = Boolean(section.image);
            const reverse = section.imagePosition === "left";

            return (
              <div
                className="panel-grid grid gap-px lg:grid-cols-[1.2fr_1fr]"
                key={section.title}
              >
                <div
                  className={`bg-background p-6 md:p-7 lg:p-9 ${reverse ? "lg:order-2" : ""}`}
                >
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                    {section.eyebrow}
                  </p>
                  <h3 className="title-balance mt-5 text-[clamp(28px,3vw,44px)] font-bold leading-tight tracking-[-0.04em]">
                    {section.title}
                  </h3>
                  <p className="mt-5 text-sm leading-8 text-muted-foreground md:text-[15px]">
                    {section.description}
                  </p>
                  <div className="mt-5 space-y-3">
                    {section.bullets.map((item) => (
                      <div
                        className="flex items-start gap-3 text-sm leading-7 text-foreground/78"
                        key={item}
                      >
                        <span className="mt-3 h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`bg-background h-full ${reverse ? "lg:order-1" : ""}`}>
                  {hasImage ? (
                    <ProjectLightboxImage
                      fillHeight
                      alt={section.imageAlt ?? section.title}
                      caption={section.caption ?? section.title}
                      sizes="(max-width: 1024px) 100vw, 720px"
                      src={section.image ?? ""}
                      variant="section"
                    />
                  ) : (
                    <div className="flex h-full min-h-[320px] flex-col justify-between p-6 md:min-h-[420px] md:p-7">
                      <div
                        className="h-1.5 w-28 rounded-full"
                        style={{ background: project.accent }}
                      />
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                          核心结果
                        </p>
                        <div className="mt-4 space-y-3">
                          {outcomes.map((item) => (
                            <div
                              className="panel-soft bg-secondary/25 p-3 text-sm leading-7 text-muted-foreground md:p-4"
                              key={item}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OutcomesGallerySection({
  gallery,
  outcomes,
  title,
  galleryLabel,
}: Readonly<{
  gallery: string[];
  outcomes: string[];
  title: string;
  galleryLabel: string;
}>) {
  return (
    <section className="border-t border-border/70 px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-9 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              项目结果
            </p>
            <h2 className="title-balance mt-4 max-w-[18ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.05em]">
              {title}
            </h2>
          </div>
          <div className="glass-panel rounded-[28px] p-6 md:p-7">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              结果说明
            </p>
            <div className="mt-4 space-y-3">
              {outcomes.map((item) => (
                <div
                  className="border-b border-border/70 pb-3 text-sm leading-7 text-muted-foreground last:border-b-0 last:pb-0 md:pb-4"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {gallery.length > 1 ? (
          <div className="mt-11 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((image, index) => (
              <ProjectLightboxImage
                alt={`${galleryLabel} 图 ${index + 1}`}
                galleryImages={gallery}
                hideFooter
                initialIndex={index}
                key={image}
                sizes="(max-width: 768px) 100vw, 33vw"
                src={image}
                variant="gallery"
                zoomable
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function VersionNavigator({
  versions,
}: Readonly<{
  versions: ProjectVersion[];
}>) {
  return (
    <section className="border-t border-border/70 px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
              版本导览
            </p>
            <h2 className="title-balance mt-4 max-w-[18ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.05em]">
              同一个项目，从 0.1 的方案整理，继续推进到 1.0 的工作台闭环。
            </h2>
          </div>
          <div className="rounded-full border border-border/70 bg-card/35 px-4 py-2 text-sm text-muted-foreground">
            点击卡片可直接跳到对应版本
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {versions.map((version) => (
            <Link
              className="panel-surface group block overflow-hidden rounded-[28px] border border-border/70 bg-card/20 p-6 transition-[border-color,transform] hover:border-primary/40 hover:-translate-y-0.5 md:p-7"
              href={`#version-${version.id}`}
              key={version.id}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                    版本 {version.label}
                  </p>
                  <h3 className="mt-4 text-[clamp(26px,3vw,40px)] font-bold leading-tight tracking-[-0.04em]">
                    {version.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-primary">{version.subtitle}</p>
                </div>
                <ArrowUpRight className="mt-1 size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-5 text-sm leading-8 text-muted-foreground">{version.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function VersionBlock({
  project,
  version,
}: Readonly<{
  project: Project;
  version: ProjectVersion;
}>) {
  const gallery = getVersionGallery(version);
  const versionTitle =
    version.label === "1.0"
      ? "从启动入口到资产沉淀，这一版已经具备更完整的工作台闭环。"
      : "早期版本先把结构讲清楚，也为后续升级保留了清晰判断。";

  const outcomesTitle =
    version.label === "1.0"
      ? "最终交付的不只是页面更新，而是一套更能承接真实创作流程的 1.0 工作台。"
      : "0.1 虽然更偏方案整理，但已经把后续产品升级最重要的判断沉淀下来。";

  return (
    <section className="border-t border-border/70 scroll-mt-28" id={`version-${version.id}`}>
      <div className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-9 xl:grid-cols-[minmax(0,1fr)_420px] xl:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                版本 {version.label}
              </p>
              <h2 className="title-balance mt-4 max-w-[14ch] text-[clamp(34px,5vw,72px)] font-black leading-[0.92] tracking-[-0.05em]">
                {version.title}
              </h2>
              <p className="mt-4 max-w-3xl text-lg text-primary">{version.subtitle}</p>
              <p className="mt-8 max-w-4xl text-base leading-8 text-foreground/76 md:text-lg">
                {version.summary}
              </p>
            </div>

            <aside className="glass-panel rounded-[28px] p-6 md:p-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                版本摘要
              </p>
              <div className="panel-grid mt-5 grid grid-cols-3 gap-px">
                {version.metrics.map((metric) => (
                  <div className="bg-background px-4 py-4 md:py-5" key={metric.label}>
                    <div className="text-lg font-black tracking-[-0.04em] text-foreground">
                      {metric.value}
                    </div>
                    <div className="mt-2 text-xs leading-5 text-muted-foreground">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>

      <OverviewPanel
        deliverables={version.deliverables}
        heading={`版本 ${version.label} 概览`}
        imageAlt={version.coverImageAlt}
        imageSrc={version.coverImage}
        project={project}
        summary={version.summary}
        title="这一版里，哪些能力被真正推进到了可展示状态？"
      />

      <DeliverablesTimelineSection
        deliverables={version.deliverables}
        timeline={version.timeline}
      />

      <NarrativeSections
        heading={`版本 ${version.label} 过程`}
        outcomes={version.outcomes}
        project={project}
        sections={version.sections}
        title={versionTitle}
      />

      <OutcomesGallerySection
        gallery={gallery}
        galleryLabel={`${project.title} ${version.label}`}
        outcomes={version.outcomes}
        title={outcomesTitle}
      />
    </section>
  );
}

function StandardProjectPage({
  project,
}: Readonly<{
  project: Project;
}>) {
  const gallery = getProjectGallery(project);

  return (
    <ProjectPageShell>
      <ProjectHero project={project} />
      <OverviewPanel
        coverTransitionName={getProjectCoverTransitionName(project.slug)}
        deliverables={project.detail.deliverables}
        imageAlt={project.title}
        imageSrc={gallery[0]}
        project={project}
        summary={project.summary}
      />
      <DeliverablesTimelineSection
        deliverables={project.detail.deliverables}
        stack={project.detail.stack}
        timeline={project.detail.timeline}
      />
      <NarrativeSections
        outcomes={project.detail.outcomes}
        project={project}
        sections={project.detail.sections}
      />
      <OutcomesGallerySection
        gallery={gallery}
        galleryLabel={project.title}
        outcomes={project.detail.outcomes}
        title="最终交付的不只是页面和功能，更是一套能落地的项目能力。"
      />
    </ProjectPageShell>
  );
}

function VersionedProjectPage({
  project,
}: Readonly<{
  project: Project;
}>) {
  const versions = project.detail.versions ?? [];
  const primaryVersion = versions[0];

  return (
    <ProjectPageShell>
      <ProjectHero project={project} />
      <OverviewPanel
        coverTransitionName={getProjectCoverTransitionName(project.slug)}
        deliverables={primaryVersion?.deliverables ?? project.detail.deliverables}
        heading="当前主版本"
        imageAlt={primaryVersion?.coverImageAlt ?? project.title}
        imageSrc={primaryVersion?.coverImage ?? project.coverImage}
        project={project}
        summary={project.summary}
        title="当前作品以 1.0 作为主叙事，完整展示工作台如何一步步成型。"
      />
      <DeliverablesTimelineSection
        deliverables={project.detail.deliverables}
        stack={project.detail.stack}
        timeline={project.detail.timeline}
      />
      <VersionNavigator versions={versions} />
      {versions.map((version) => (
        <VersionBlock key={version.id} project={project} version={version} />
      ))}
    </ProjectPageShell>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  if (project.detail.versions?.length) {
    return <VersionedProjectPage project={project} />;
  }

  return <StandardProjectPage project={project} />;
}
