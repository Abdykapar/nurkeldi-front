/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

export default function BuildingAwards({ data, title, document = false }: any) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="max-w-330 mx-auto mt-25 mb-15">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">{title}</h2>

      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        slidesPerView={4}
        spaceBetween={20}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 }
        }}
      >
        {data.map((item: any, i: number) => (
          <SwiperSlide key={i}>
            <div>
              <div
                className={`relative w-full rounded-xl overflow-hidden ${
                  document ? "aspect-[210/297] bg-white border border-gray-200" : "h-40"
                }`}
              >
                <img
                  src={item.file}
                  alt=""
                  className={`absolute inset-0 w-full h-full ${document ? "object-contain" : "object-cover"}`}
                />
              </div>
              {/* <p className="mt-2 text-sm text-gray-700">{item.label}</p> */}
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
