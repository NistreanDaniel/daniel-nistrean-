"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import type { Screenshot } from "@/lib/screenshots";
import { SPRING } from "./Disclosure";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type Labels = { close: string; prev: string; next: string; open: string };

export function ScreenshotGallery({
  images,
  name,
  accent,
  emptyLabel,
  labels,
  placeholderIcon,
}: {
  images: Screenshot[];
  name: string;
  accent: string;
  emptyLabel: string;
  labels: Labels;
  placeholderIcon?: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, close, step]);

  if (images.length === 0) {
    return (
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex aspect-[9/19.5] w-[150px] shrink-0 flex-col items-center justify-center gap-3 rounded-[18px] border border-sep sm:w-[170px]"
            style={{ background: `color-mix(in srgb, ${accent} ${10 - i * 3}%, var(--cell))` }}
          >
            {i === 0 && (
              <>
                {placeholderIcon}
                <span className="px-4 text-center text-[13px] text-secondary">{emptyLabel}</span>
              </>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Lightbox sits on a dark backdrop, so its glass is always the dark variant.
  const glassBtn =
    "glass press pointer-events-auto grid place-items-center rounded-full text-white [background:rgb(255_255_255/0.14)] [--glass-edge:rgb(255_255_255/0.2)]";

  return (
    <MotionConfig reducedMotion="user">
      <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4">
        {images.map(({ src, label }, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${labels.open}: ${name}${label ? ` – ${label}` : ` ${i + 1}`}`}
            className="press relative aspect-[9/19.5] w-[150px] shrink-0 snap-start rounded-[18px] focus-visible:ring-2 focus-visible:ring-tint focus-visible:outline-none sm:w-[170px]"
          >
            <motion.div
              layoutId={`shot-${src}`}
              className="absolute inset-0 overflow-hidden border border-sep bg-fill"
              style={{ borderRadius: 18 }}
              transition={SPRING}
            >
              <Image
                src={src}
                alt={label ? `${name}: ${label}` : `${name} screenshot ${i + 1}`}
                fill
                sizes="(min-width: 640px) 170px, 150px"
                className="object-cover"
              />
            </motion.div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={name}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={close}
          >
            {/* Backdrop fades separately so the image can fly in from its thumbnail */}
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.div
              layoutId={`shot-${images[index].src}`}
              className="relative aspect-[9/19.5] h-[min(85dvh,calc(90vw*19.5/9))] overflow-hidden bg-black"
              style={{ borderRadius: 36 }}
              transition={SPRING}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[index].src}
                alt={images[index].label ? `${name}: ${images[index].label}` : `${name} screenshot ${index + 1}`}
                fill
                sizes="420px"
                className="object-contain"
                priority
              />
            </motion.div>

            <motion.div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                onClick={close}
                aria-label={labels.close}
                autoFocus
                className={`${glassBtn} absolute top-[calc(16px+env(safe-area-inset-top))] right-4 h-11 w-11`}
              >
                <X className="h-5 w-5" />
              </button>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    aria-label={labels.prev}
                    className={`${glassBtn} absolute left-3 h-12 w-12 sm:left-8`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    aria-label={labels.next}
                    className={`${glassBtn} absolute right-3 h-12 w-12 sm:right-8`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <p className="glass absolute [background:rgb(255_255_255/0.14)] [--glass-edge:rgb(255_255_255/0.2)] bottom-[calc(20px+env(safe-area-inset-bottom))] rounded-full px-3 py-1 text-xs font-medium text-white tabular-nums">
                    {index + 1} / {images.length}
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
