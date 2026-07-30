"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { useTranslation } from "react-i18next";

function getYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}

// `data` is typed loosely (`unknown`) because callers pass genuinely different
// shapes here: AboutResponse (no `media_links` field) from app/about/page.tsx,
// and an untyped building-detail response (which does have `media_links`)
// from BuildingMain.tsx. Narrowed below to what this component actually reads.
export default function BuildingMedia({ data }: { data?: unknown }) {
  const { t } = useTranslation();
  const swiperRef = useRef<SwiperType | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const mediaLinks = (data as { media_links?: string[] } | null | undefined)?.media_links;

  return (
    <section className="max-w-330 mx-auto mt-20 mb-25">
      <h2 className="text-center text-[#E31E24] text-[28px] font-medium mb-8">{t("building.media.title")}</h2>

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
        {mediaLinks?.map((link: string, i: number) => {
          const videoId = getYoutubeId(link);

          return (
            <SwiperSlide key={i}>
              <div className="relative w-full h-40 rounded-xl overflow-hidden bg-black">
                {playingIndex === i && videoId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                    title={t("building.media.itemTitle", { index: i + 1 })}
                    className="absolute inset-0 w-full h-full"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingIndex(i)}
                    className="group absolute inset-0 w-full h-full cursor-pointer"
                    aria-label={t("building.media.watchVideo", { index: i + 1 })}
                  >
                    {videoId && (
                      <Image
                        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                        alt={t("building.media.itemTitle", { index: i + 1 })}
                        fill
                        className="object-cover"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <div className="w-0 h-0 border-y-8 border-y-transparent border-l-14 border-l-[#E31E24] ml-1" />
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </SwiperSlide>
          );
        })}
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
