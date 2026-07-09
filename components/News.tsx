"use client";

import Image from "next/image";
import { useSwiper } from "swiper/react";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";
import SimpleSlider from "./elements/SimpleSlider";

const newsItems = [
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" },
  { title: "ЖК «Город Солнца»", imageSrc: "/about-us.png" }
];

function NewsCard({ data }: { data: { title: string; imageSrc: string } }) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-2">
      <Image
        src={data.imageSrc}
        alt={data.title}
        width={429}
        height={265}
        style={{ borderRadius: "8px", objectFit: "cover" }}
      />
      <p className="text-(--color-black) text-[24px]">{data.title}</p>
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
  return (
    <div className="max-w-[1320px] mx-auto mt-[80px] md:mt-[172px] px-4 md:px-0" id="news">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">НОВОСТИ</h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of
        type and scrambled it to make a type specimen book.
      </p>

      <div className="mt-8">
        <SimpleSlider
          slides={newsItems}
          Content={NewsCard}
          NextPrevButtons={NextPrevButtons}
          slidesPerView={3}
        />
      </div>
    </div>
  );
}
