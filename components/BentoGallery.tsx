/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface BentoImage {
  src: string;
  alt: string;
  caption?: string;
  featured?: boolean;
}

// Each array is one row: numbers are flex-grow fractions (e.g. [3,1] → 75% + 25%)
const DESKTOP_PATTERNS: number[][] = [
  [3, 1],
  [1, 1, 1],
  [1, 3],
  [2, 1, 1],
  [1, 1, 2],
  [2, 2],
  [1, 2, 1],
  [1, 1, 1, 1]
];

const MOBILE_PATTERNS: number[][] = [
  [2, 1],
  [1, 1],
  [1, 2],
  [1, 1]
];

// Alternating heights create visual rhythm
const DESKTOP_HEIGHTS = [300, 240, 310, 240, 280, 240];
const MOBILE_HEIGHTS = [200, 160, 210, 160];

// ── Helpers ────────────────────────────────────────────────────────────────────

interface Row {
  items: { img: BentoImage; flatIdx: number }[];
  fractions: number[];
}

function buildRows(images: BentoImage[], patterns: number[][]): Row[] {
  const rows: Row[] = [];
  let flatIdx = 0;
  let patternIdx = 0;

  while (flatIdx < images.length) {
    const pattern = patterns[patternIdx % patterns.length];
    const slice = images.slice(flatIdx, flatIdx + pattern.length);
    rows.push({
      items: slice.map((img) => ({ img, flatIdx: flatIdx++ })),
      fractions: pattern.slice(0, slice.length)
    });
    patternIdx++;
  }

  return rows;
}

// ── Hooks ──────────────────────────────────────────────────────────────────────

function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const update = () => setMobile(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return mobile;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

// ── Lightbox ───────────────────────────────────────────────────────────────────

interface LightboxProps {
  images: BentoImage[];
  index: number;
  reduced: boolean;
  onClose: () => void;
  onNavigate: (i: number) => void;
}

function Lightbox({ images, index, reduced, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = images.length;
  const current = images[index];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % total);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onNavigate]);

  return (
    <div
      className={[
        "fixed inset-0 z-50 flex items-center justify-center bg-black/90",
        reduced ? "" : "transition-opacity duration-300"
      ].join(" ")}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        ref={closeRef}
        onClick={onClose}
        className="absolute outline-none top-4 right-4 z-10 text-white text-4xl leading-none p-2 rounded hover:opacity-70"
        aria-label="Close lightbox"
      >
        ×
      </button>

      {total > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + total) % total);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white text-5xl leading-none p-2 rounded hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % total);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white text-5xl leading-none p-2 rounded hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}

      <div className="relative mx-16 w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative aspect-video">
          <Image src={current.src} alt={current.alt} fill className="object-contain" priority />
        </div>
        {current.caption && <p className="mt-3 text-center text-white/70 text-sm">{current.caption}</p>}
      </div>

      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm select-none">
        {index + 1} / {total}
      </span>
    </div>
  );
}

// ── BentoGallery ───────────────────────────────────────────────────────────────

interface BentoGalleryProps {
  images: BentoImage[];
}

export default function BentoGallery({ images }: BentoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  const sorted = useMemo(
    () => [...images].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)),
    [images]
  );

  const patterns = isMobile ? MOBILE_PATTERNS : DESKTOP_PATTERNS;
  const heights = isMobile ? MOBILE_HEIGHTS : DESKTOP_HEIGHTS;
  const rows = useMemo(() => buildRows(sorted, patterns), [sorted, patterns]);

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);

  const closeLightbox = useCallback(() => {
    const prev = lightboxIndex;
    setLightboxIndex(null);
    if (prev !== null) requestAnimationFrame(() => cellRefs.current[prev]?.focus());
  }, [lightboxIndex]);

  const navigate = useCallback((i: number) => setLightboxIndex(i), []);

  return (
    <>
      <div className="flex flex-col gap-3">
        {rows.map((row, rowIdx) => {
          const rowHeight = heights[rowIdx % heights.length];
          return (
            <div key={rowIdx} className="flex gap-3" style={{ height: rowHeight }}>
              {row.items.map(({ img, flatIdx }, imgIdx) => (
                <button
                  key={flatIdx}
                  ref={(el) => {
                    cellRefs.current[flatIdx] = el;
                  }}
                  onClick={() => openLightbox(flatIdx)}
                  className="relative overflow-hidden rounded-2xl group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                  style={{ flex: row.fractions[imgIdx] }}
                  aria-label={`View ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className={[
                      "object-cover",
                      reduced ? "" : "transition-transform duration-400 ease-out group-hover:scale-105"
                    ].join(" ")}
                    priority={flatIdx === 0}
                  />
                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent pt-8 p-3 pointer-events-none">
                      <p className="text-white text-sm leading-snug">{img.caption}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={sorted}
          index={lightboxIndex}
          reduced={reduced}
          onClose={closeLightbox}
          onNavigate={navigate}
        />
      )}
    </>
  );
}
