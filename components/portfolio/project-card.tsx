"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowUpRight } from "lucide-react";

import {
  clearHoverPreview,
  setHoverPreview,
} from "@/components/portfolio/hover-preview";
import type { Project } from "@/lib/portfolio-data";
import { getProjectCoverTransitionName } from "@/lib/view-transitions";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      animate={{ opacity: 1, scale: 1 }}
      className="border-b border-r border-border/70"
      exit={{ opacity: 0, scale: 0.96 }}
      initial={{ opacity: 0, scale: 0.98 }}
      layout
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        className="group relative flex h-full flex-col px-5 pb-7 pt-7 text-left transition-[background-color] duration-500 hover:bg-foreground/[0.022] md:px-6"
        data-cursor="view"
        href={`/projects/${project.slug}`}
        onMouseEnter={() =>
          setHoverPreview({
            src: project.coverImage,
            gradient: project.coverGradient,
            position: project.coverPosition,
            title: project.title,
            visible: true,
          })
        }
        onMouseLeave={() => clearHoverPreview()}
      >
        <span className="text-5xl font-black leading-none tracking-[-0.05em] text-foreground/[0.13] transition-[color] duration-500 group-hover:text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>

        <ArrowUpRight className="absolute right-5 top-7 size-4 -translate-x-1 text-foreground/30 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />

        <div
          className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[10px] border border-border/70 bg-foreground/[0.02]"
          style={{ viewTransitionName: getProjectCoverTransitionName(project.slug) }}
        >
          {project.coverImage ? (
            <Image
              alt={project.title}
              className="object-cover transition-[transform,opacity] duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              src={project.coverImage}
              style={{ objectPosition: project.coverPosition ?? "center" }}
            />
          ) : (
            <div
              className="h-full w-full scale-100 opacity-90 transition-[transform,opacity] duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
              style={{
                background: project.coverGradient,
                backgroundPosition: project.coverPosition ?? "center",
                backgroundSize: "cover",
              }}
            />
          )}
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
    </motion.div>
  );
}

type ProjectGridProps = {
  projects: Array<Project & { displayIndex: number }>;
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 border-l border-t border-border/70 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {projects.map((project) => (
          <ProjectCard index={project.displayIndex} key={project.slug} project={project} />
        ))}
      </AnimatePresence>
    </div>
  );
}
