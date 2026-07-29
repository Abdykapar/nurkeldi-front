/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { useTranslation } from "react-i18next";
import FileIcon from "../icons/FileIcon";

export default function BuildingDocs({ title, data }: { title?: string; data: any }) {
  const { t } = useTranslation();
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="max-w-330 mx-auto mt-20 mb-15" id="documents">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">
        {title ?? t("building.docs.title")}
      </h2>

      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        slidesPerView={6}
        spaceBetween={16}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 }
        }}
      >
        {data?.documents?.map((doc: any, i: number) => (
          <SwiperSlide key={i}>
            <a
              href={doc?.photo?.file}
              download={doc?.title || true}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer group block"
            >
              <div className="w-full aspect-3/4 rounded-xl border border-gray-200 group-hover:border-gray-300 transition-colors flex items-center justify-center">
                <FileIcon />
              </div>
              <p className="mt-2 text-sm text-gray-700">{doc.title}</p>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
