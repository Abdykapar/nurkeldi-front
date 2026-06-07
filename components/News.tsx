"use client";

import Image from "next/image";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";
import SimpleSlider from "./elements/SimpleSlider";
import { useMemo } from "react";
import { Box } from "@mui/material";
import { useSwiper } from "swiper/react";

function NewsCard({ data }: { data: { title: string; imageSrc: string } }) {
  const { title, imageSrc } = data;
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
  const items = useMemo(
    () => [
      {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageSrc: "/about-us.png"
      },
      {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageSrc: "/about-us.png"
      },
      {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageSrc: "/about-us.png"
      },
      {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageSrc: "/about-us.png"
      },
      {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageSrc: "/about-us.png"
      }
    ],
    []
  );
  return (
    <div className="max-w-330 mx-auto mt-43" id="news">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center">НОВОСТИ</h2>
      <p className="text-(--color-black) mt-4 text-center max-w-163 mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>

      <Box sx={{ mt: 8 }}>
        <SimpleSlider Content={NewsCard} slides={items} NextPrevButtons={NextPrevButtons} />
      </Box>
    </div>
  );
}
