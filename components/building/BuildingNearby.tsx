"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

const ITEMS = [
  { label: "Школа им Куренкеева 100 м", image: "/about-us.png" },
  { label: "Азия маркет 50 м", image: "/about-us.png" },
  { label: "ЦОН 300 м", image: "/about-us.png" },
  { label: "Супермаркет Ала Арча 500 м", image: "/about-us.png" },
  { label: "Парк Ататюрк 200 м", image: "/about-us.png" },
  { label: "Больница 400 м", image: "/about-us.png" },
];

export default function BuildingNearby() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="max-w-330 mx-auto mt-[100px] mb-[60px]">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">
        ЧТО РЯДОМ?
      </h2>

      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        slidesPerView={4}
        spaceBetween={20}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {ITEMS.map((item, i) => (
          <SwiperSlide key={i}>
            <div>
              <div className="relative w-full h-[160px] rounded-xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm text-gray-700">{item.label}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#E31E24] hover:text-[#E31E24] transition-colors"
        >
          ‹
        </button>
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#E31E24] hover:text-[#E31E24] transition-colors"
        >
          ›
        </button>
      </div>
    </section>
  );
}
