/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

export default function SimpleSlider({
  slides,
  NextPrevButtons,
  Content,
  slidesPerView = 3,
  autoplayDelay,
}: {
  slides: any[];
  NextPrevButtons?: React.ComponentType;
  Content: React.ComponentType<{ data: any }>;
  slidesPerView?: number;
  autoplayDelay?: number;
}) {
  return (
    <Swiper
      className="w-full"
      modules={autoplayDelay ? [Autoplay] : []}
      spaceBetween={16}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: Math.min(2, slidesPerView) },
        1024: { slidesPerView },
      }}
      loop={slides.length > slidesPerView}
      watchOverflow
      autoplay={autoplayDelay ? { delay: autoplayDelay, disableOnInteraction: false } : false}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <Content data={slide} />
        </SwiperSlide>
      ))}

      {NextPrevButtons && <NextPrevButtons />}
    </Swiper>
  );
}
