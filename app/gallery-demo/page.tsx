"use client";

import { useState } from "react";
import BentoGallery, { BentoImage } from "@/components/BentoGallery";

const ALL_IMAGES: BentoImage[] = [
  { src: "https://picsum.photos/seed/a1/800/600",  alt: "Mountain vista",      caption: "Mountain vista",      featured: true },
  { src: "https://picsum.photos/seed/a2/800/600",  alt: "Forest path",         caption: "Forest path",         featured: true },
  { src: "https://picsum.photos/seed/a3/800/600",  alt: "Ocean sunset" },
  { src: "https://picsum.photos/seed/a4/800/600",  alt: "City skyline",        caption: "City skyline" },
  { src: "https://picsum.photos/seed/a5/800/600",  alt: "Desert dunes" },
  { src: "https://picsum.photos/seed/a6/800/600",  alt: "Snowy peaks",         caption: "Snowy peaks" },
  { src: "https://picsum.photos/seed/a7/800/600",  alt: "Tropical beach" },
  { src: "https://picsum.photos/seed/a8/800/600",  alt: "Autumn leaves",       caption: "Autumn leaves" },
  { src: "https://picsum.photos/seed/a9/800/600",  alt: "Waterfall" },
  { src: "https://picsum.photos/seed/a10/800/600", alt: "Lavender fields",     caption: "Lavender fields" },
  { src: "https://picsum.photos/seed/a11/800/600", alt: "Northern lights" },
  { src: "https://picsum.photos/seed/a12/800/600", alt: "Cherry blossoms",     caption: "Cherry blossoms" },
];

export default function GalleryDemoPage() {
  const [count, setCount] = useState(12);
  const images = ALL_IMAGES.slice(0, count);

  return (
    <main className="min-h-screen bg-gray-950 text-white px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Bento Gallery Demo</h1>
        <p className="text-white/50 text-sm mb-8">
          Click any image to open the lightbox. Use arrow keys or click arrows to navigate. Press Escape to close.
        </p>

        <div className="flex items-center gap-4 mb-8">
          <label htmlFor="count-range" className="text-sm text-white/70 shrink-0">
            Image count: <span className="text-white font-medium">{count}</span>
          </label>
          <input
            id="count-range"
            type="range"
            min={3}
            max={ALL_IMAGES.length}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-48 accent-red-500"
          />
        </div>

        <BentoGallery images={images} />
      </div>
    </main>
  );
}
