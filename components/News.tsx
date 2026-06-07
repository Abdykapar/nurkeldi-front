"use client";

import { useState } from "react";
import Image from "next/image";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";
import { useSwiper } from "swiper/react";

const newsItems = [
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" }
];

const VISIBLE = 3;

function NewsCard({ title, imageSrc }: { title: string; imageSrc: string }) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-2">
      <Image
        src={imageSrc}
        alt={title}
        width={429}
        height={265}
        style={{ borderRadius: "8px", objectFit: "cover" }}
      />
      <p className="text-(--color-black) text-[24px]">{title}</p>
    </div>
  );
}

function NextPrevButtons() {
  const swiper = useSwiper();
  return (
    <div className="mt-8 flex justify-center gap-4">
      <IconButton onClick={() => swiper.slidePrev()}>
        <LeftCircleArrow />
      </IconButton>
      <IconButton onClick={() => swiper.slideNext()}>
        <RightCircleArrow />
      </IconButton>
    </div>
  );
}

export default function News() {
  const [index, setIndex] = useState(0);
  const maxIndex = newsItems.length - VISIBLE;

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <div className="max-w-[1320px] mx-auto mt-[172px]" id="news">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">НОВОСТИ</h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of
        type and scrambled it to make a type specimen book.
      </p>

      <div className="overflow-hidden mt-8">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${index} * (100% / ${VISIBLE} + ${(16 * (VISIBLE - 1)) / VISIBLE}px)))`
          }}
        >
          {newsItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0"
              style={{ width: `calc((100% - ${(VISIBLE - 1) * 16}px) / ${VISIBLE})` }}
            >
              <NewsCard title={item.title} imageSrc={item.imageSrc} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <IconButton onClick={prev} disabled={index === 0}>
          <LeftCircleArrow />
        </IconButton>
        <IconButton onClick={next} disabled={index === maxIndex}>
          <RightCircleArrow />
        </IconButton>
      </div>
    </div>
  );
}
