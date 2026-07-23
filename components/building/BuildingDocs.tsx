"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

const DOCS = [
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
  { label: "Красная книга" },
];

export default function BuildingDocs({ title = "ДОКУМЕНТАЦИИ" }: { title?: string }) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="max-w-330 mx-auto mt-[80px] mb-[60px]">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">
        {title}
      </h2>

      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        slidesPerView={6}
        spaceBetween={16}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }}
      >
        {DOCS.map((doc, i) => (
          <SwiperSlide key={i}>
            <div className="cursor-pointer group">
              <div className="w-full aspect-[3/4] rounded-xl bg-gray-200 group-hover:bg-gray-300 transition-colors" />
              <p className="mt-2 text-sm text-gray-700">{doc.label}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
