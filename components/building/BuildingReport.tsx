/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { useTranslation } from "react-i18next";

export default function BuildingReport({ data }: any) {
  const { t } = useTranslation();
  const swiperRef = useRef<SwiperType | null>(null);

  const items = useMemo(
    () => data?.construction_reports?.map((n: any) => ({ date: n.title, image: n.photo?.file })) ?? [],
    [data]
  );

  return (
    <section className="max-w-330 mx-auto mt-20 mb-25" id="report">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">{t("building.report.title")}</h2>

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
        {items.map((item: any, i: number) => (
          <SwiperSlide key={i}>
            <div>
              <div className="relative w-full h-40 rounded-xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={t("building.report.alt", { date: item.date })}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">{item.date}</p>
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
