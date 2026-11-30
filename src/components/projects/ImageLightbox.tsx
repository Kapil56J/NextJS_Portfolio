"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/types/project";

const SWIPE_THRESHOLD = 80;

export default function ImageLightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: ProjectImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const multiple = images.length > 1;

  useEffect(() => setMounted(true), []);

  const go = useCallback(
    (step: number) => {
      if (index === null || !multiple) return;
      setDirection(step);
      onIndexChange((index + step + images.length) % images.length);
    },
    [index, images.length, multiple, onIndexChange]
  );

  // Scroll lock and focus handoff, once per open/close.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  // Keyboard navigation and focus trap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) go(1);
    else if (info.offset.x > SWIPE_THRESHOLD) go(-1);
  };

  if (!mounted) return null;

  const image = index !== null ? images[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && image && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot ${index! + 1} of ${images.length}: ${image.alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#04060d]/95 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="font-mono text-xs tracking-wider text-muted" aria-live="polite">
              {index! + 1} / {images.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-white/5 text-foreground transition-colors hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={image.src}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                drag={multiple ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                onClick={(e) => e.stopPropagation()}
                className="flex h-full max-h-full items-center justify-center"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 480px, 90vw"
                  draggable={false}
                  className="h-auto max-h-[calc(100dvh-10rem)] w-auto rounded-2xl border border-border object-contain select-none"
                />
              </motion.div>
            </AnimatePresence>

            {multiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-white/5 text-foreground transition-colors hover:bg-white/10 sm:left-6 sm:flex"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-white/5 text-foreground transition-colors hover:bg-white/10 sm:right-6 sm:flex"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          <div className="flex min-h-16 items-center justify-center gap-4 px-4 py-4 text-center">
            {multiple && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous screenshot"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong text-foreground sm:hidden"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            <p className="text-sm text-muted">{image.caption ?? image.alt}</p>
            {multiple && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next screenshot"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong text-foreground sm:hidden"
              >
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
