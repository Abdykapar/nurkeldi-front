"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Comment from "./icons/Comment";

const feedbackItems = [
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "ЖК «Город Солнца»",
    imageSrc: "/about-us.png",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const VISIBLE = 4;
const INTERVAL = 3000;

function FeedbackCard({
  title,
  imageSrc,
  comment,
}: {
  title: string;
  imageSrc: string;
  comment: string;
}) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-4 p-4 border border-[var(--color-gray)]">
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-start">
          <Image
            src={imageSrc}
            alt={title}
            width={32}
            height={32}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
          <div className="text-[var(--color-black)] text-[16px]">{title}</div>
        </div>
        <Comment />
      </div>
      <p className="text-[var(--color-black)] text-[16px]">{comment}</p>
    </div>
  );
}

export default function Feedback() {
  const [index, setIndex] = useState(0);
  const maxIndex = feedbackItems.length - VISIBLE;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <div className="max-w-[1320px] mx-auto mt-[172px]" id="feedback">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">
        ОТЗЫВЫ
      </h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>

      <div className="overflow-hidden mt-8">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${index} * (100% / ${VISIBLE} + ${16 * (VISIBLE - 1) / VISIBLE}px)))`,
          }}
        >
          {feedbackItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0"
              style={{ width: `calc((100% - ${(VISIBLE - 1) * 16}px) / ${VISIBLE})` }}
            >
              <FeedbackCard
                title={item.title}
                imageSrc={item.imageSrc}
                comment={item.comment}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
