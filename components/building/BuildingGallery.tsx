"use client";

import BentoGallery, { BentoImage } from "@/components/BentoGallery";

const galleryImages: BentoImage[] = [
  // { src: "https://picsum.photos/seed/b1/900/700", alt: "Галерея 1",  featured: true },
  // { src: "https://picsum.photos/seed/b2/900/700", alt: "Галерея 2",  featured: true },
  // { src: "https://picsum.photos/seed/b3/800/600", alt: "Галерея 3" },
  // { src: "https://picsum.photos/seed/b4/800/600", alt: "Галерея 4" },
  // { src: "https://picsum.photos/seed/b5/800/600", alt: "Галерея 5" },
  // { src: "https://picsum.photos/seed/b6/800/600", alt: "Галерея 6" },
  // { src: "https://picsum.photos/seed/b7/800/600", alt: "Галерея 7" },
  // { src: "https://picsum.photos/seed/b8/800/600", alt: "Галерея 8" },
  // { src: "https://picsum.photos/seed/b9/800/600", alt: "Галерея 9" },
  // { src: "https://picsum.photos/seed/b10/800/600", alt: "Галерея 10" },
];

export default function BuildingGallery() {
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="gallery">
      <div className="flex justify-center mt-37.5 mb-8">
        <h2 className="text-(--color-red) text-[32px] font-medium">ГАЛЕРЕЯ</h2>
      </div>

      <BentoGallery images={galleryImages} />
    </div>
  );
}
