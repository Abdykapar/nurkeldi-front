/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

export default function SimpleSlider({
  slides,
  NextPrevButtons,
  Content,
  slidesPerView = 3
}: {
  slides: { title: string; imageSrc: string }[];
  NextPrevButtons?: React.ComponentType;
  Content: React.ComponentType<{ data: any }>;
  slidesPerView?: number;
}) {
  return (
    <Swiper
      className="w-full"
      spaceBetween={16}
      slidesPerView={slidesPerView}
      loop={slides.length > 3}
      watchOverflow
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={`${slide.title}-${index}`}>
          <Content data={slide} />
        </SwiperSlide>
      ))}

      {NextPrevButtons && <NextPrevButtons />}
    </Swiper>
  );
}
