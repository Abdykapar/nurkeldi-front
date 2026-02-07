import Image from "next/image";
import React from "react";
import BlackButton from "./buttons/BlackButton";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";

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
      <p className="text-[var(--color-black)] text-[24px]">{title}</p>
    </div>
  );
}

export default function News() {
  return (
    <div className="max-w-[1320px] mx-auto mt-[172px]">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">
        НОВОСТИ
      </h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>

      <div className="grid grid-cols-3 gap-x-4 gap-y-8 mt-8">
        <NewsCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <NewsCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <NewsCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <IconButton>
          <LeftCircleArrow />
        </IconButton>
        <IconButton>
          <RightCircleArrow />
        </IconButton>
      </div>
    </div>
  );
}
