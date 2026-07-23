"use client";

import Image from "next/image";
import Comment from "./icons/Comment";
import SimpleSlider from "./elements/SimpleSlider";

const feedbackItems = [
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

function FeedbackCard({ data }: { data: { title: string; imageSrc: string; comment: string } }) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-4 p-4 border border-[var(--color-gray)]">
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-start">
          <Image
            src={data.imageSrc}
            alt={data.title}
            width={32}
            height={32}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
          <div className="text-[var(--color-black)] text-[16px]">{data.title}</div>
        </div>
        <Comment />
      </div>
      <p className="text-[var(--color-black)] text-[16px]">{data.comment}</p>
    </div>
  );
}

export default function Feedback() {
  return (
    <div className="max-w-[1320px] mx-auto mt-[80px] md:mt-[172px] px-4 md:px-0" id="feedback">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">ОТЗЫВЫ</h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of
        type and scrambled it to make a type specimen book.
      </p>

      <div className="mt-8">
        <SimpleSlider
          slides={feedbackItems}
          Content={FeedbackCard}
          slidesPerView={4}
          autoplayDelay={3000}
        />
      </div>
    </div>
  );
}
