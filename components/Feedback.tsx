"use client";

import Image from "next/image";
import Comment from "./icons/Comment";
import SimpleSlider from "./elements/SimpleSlider";
import { useMemo } from "react";

function FeedbackCard({ data }: { data: { title: string; imageSrc: string; comment: string } }) {
  const { title, imageSrc, comment } = data;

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

          <div className="text-(--color-black) text-[16px]">{title}</div>
        </div>

        <Comment />
      </div>

      <p className="text-(--color-black) text-[16px]">{comment}</p>
    </div>
  );
}

export default function Feedback() {
  const items = useMemo(
    () => [
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        title: "Ана де армас",
        imageSrc: "/about-us.png",
        comment:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      }
    ],
    []
  );

  return (
    <div className="max-w-330 mx-auto mt-43" id="feedback">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center">ОТЗЫВЫ</h2>
      <p className="text-(--color-black) mt-4 text-center max-w-163 mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>

      <div className="mt-8">
        <SimpleSlider slidesPerView={4} Content={FeedbackCard} slides={items} />
      </div>
    </div>
  );
}
