"use client";

import NextImage from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useEffect, useState } from "react";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ProjectLightboxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  fillHeight?: boolean;
  zoomable?: boolean;
  caption?: string;
  footerLabel?: string;
  variant?: "hero" | "section" | "gallery";
  galleryImages?: string[];
  initialIndex?: number;
  hideFooter?: boolean;
  viewTransitionName?: string;
};

type Orientation = "landscape" | "portrait";

function getFrameClass(variant: ProjectLightboxImageProps["variant"], orientation: Orientation, fillHeight?: boolean) {
  const isPortrait = orientation === "portrait";

  if (variant === "gallery") {
    return isPortrait ? "aspect-[9/16]" : "aspect-[16/9]";
  }

  if (variant === "section") {
    if (fillHeight) return "h-full";
    return isPortrait ? "aspect-[9/16]" : "aspect-[16/9]";
  }

  return isPortrait ? "aspect-[9/16]" : "aspect-[16/9]";
}

function getSurfaceClass(
  variant: ProjectLightboxImageProps["variant"],
  orientation: Orientation,
  fillHeight?: boolean,
) {
  if (fillHeight) return "h-full w-full";

  if (orientation !== "portrait") {
    return "w-full";
  }

  if (variant === "gallery") return "w-full";

  return "mx-auto w-full max-w-[420px]";
}

function getModalFrameClass(orientation: Orientation) {
  return orientation === "portrait"
    ? "mx-auto h-[min(78vh,760px)] w-full max-w-[520px]"
    : "h-[min(76vh,680px)] w-full";
}

function useImageOrientation(src: string) {
  const [orientation, setOrientation] = useState<Orientation>("landscape");

  useEffect(() => {
    let active = true;
    const image = new window.Image();

    image.onload = () => {
      if (!active) {
        return;
      }

      setOrientation(image.naturalHeight > image.naturalWidth ? "portrait" : "landscape");
    };

    image.src = src;

    return () => {
      active = false;
    };
  }, [src]);

  return orientation;
}

export function ProjectLightboxImage({
  src,
  alt,
  sizes,
  priority = false,
  fillHeight = false,
  zoomable = false,
  caption,
  footerLabel,
  variant = "section",
  galleryImages,
  initialIndex = 0,
  hideFooter = false,
  viewTransitionName,
}: ProjectLightboxImageProps) {
  const images = galleryImages?.length ? galleryImages : [src];
  const safeInitialIndex = Math.min(initialIndex, images.length - 1);
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(safeInitialIndex);
  const previewOrientation = useImageOrientation(src);
  const currentSrc = images[currentIndex] ?? src;
  const modalOrientation = useImageOrientation(currentSrc);

  useEffect(() => {
    if (!open) {
      setCurrentIndex(safeInitialIndex);
    }
  }, [open, safeInitialIndex]);

  useEffect(() => {
    if (!open || images.length <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex((value) => (value - 1 + images.length) % images.length);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentIndex((value) => (value + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, open]);

  const frameClassName = getFrameClass(variant, previewOrientation, fillHeight);
  const surfaceClassName = getSurfaceClass(variant, previewOrientation, fillHeight);
  const modalFrameClassName = getModalFrameClass(modalOrientation);
  const hasGalleryNavigation = images.length > 1;
  const goToPrevious = () => {
    setCurrentIndex((value) => (value - 1 + images.length) % images.length);
  };
  const goToNext = () => {
    setCurrentIndex((value) => (value + 1) % images.length);
  };

  const media = (
    <div
      className={cn("relative overflow-hidden bg-background", frameClassName)}
      style={viewTransitionName ? { viewTransitionName } : undefined}
    >
      <NextImage
        alt={alt}
        className={cn(
          "object-cover brightness-[0.94] saturate-[0.92] transition-[transform,filter] duration-700 will-change-transform",
          zoomable
            ? "group-hover:scale-[1.035] group-hover:brightness-100 group-hover:saturate-100"
            : undefined,
        )}
        fill
        priority={priority}
        sizes={sizes}
        src={src}
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/8" />
      {caption ? (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 text-sm leading-7 text-white/76 md:p-8">
          {caption}
        </div>
      ) : null}
      {zoomable ? (
        <div className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/88 backdrop-blur-md">
          <Expand className="size-3.5" />
          放大查看
        </div>
      ) : null}
    </div>
  );

  const footer =
    !hideFooter && footerLabel ? (
      <div className="p-4 text-sm text-muted-foreground">{footerLabel}</div>
    ) : null;

  if (!zoomable) {
    return (
      <div className={cn("panel-surface overflow-hidden", surfaceClassName)}>
        {media}
        {footer}
      </div>
    );
  }

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <button
          className={cn(
            "interactive-focus panel-surface group block overflow-hidden text-left transition-[border-color,box-shadow] hover:border-primary/40",
            surfaceClassName,
          )}
          data-cursor="view"
          type="button"
        >
          {media}
          {footer}
        </button>
      </DialogTrigger>
      <DialogContent className="w-[min(1100px,92vw)] border border-border/70 bg-background/92 p-3 md:p-4">
        <div
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-[28px] bg-black/50",
            modalFrameClassName,
          )}
        >
          <NextImage
            alt={alt}
            className="object-contain"
            fill
            sizes="92vw"
            src={currentSrc}
          />
          {hasGalleryNavigation ? (
            <>
              <button
                aria-label="上一张"
                className="interactive-focus absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/88 backdrop-blur-md transition-[background-color,border-color,color] hover:bg-black/65"
                onClick={goToPrevious}
                type="button"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                aria-label="下一张"
                className="interactive-focus absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/88 backdrop-blur-md transition-[background-color,border-color,color] hover:bg-black/65"
                onClick={goToNext}
                type="button"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          ) : null}
        </div>
        <div className="flex flex-col gap-1 px-1 pb-1 pt-2">
          <h3 className="text-base font-semibold tracking-[-0.02em] text-foreground">{alt}</h3>
          {hasGalleryNavigation ? (
            <p className="text-sm text-muted-foreground">
              第 {currentIndex + 1} / {images.length} 张
            </p>
          ) : footerLabel ? (
            <p className="text-sm text-muted-foreground">{footerLabel}</p>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
