import React from "react";
import BackButton from "../buttons/BackButton";
import Image from "next/image";

export default function NewsItem({ title }: { title: string }) {
  return (
    <div className="max-w-[1320px] mx-auto mt-[56px] relative" id="news-item">
      <div className="absolute left-0 mt-[-16px]">
        <BackButton />
      </div>

      <div className="max-w-[874px] mx-auto flex flex-col items-start justify-center gap-4">
        <div className="flex flex-col items-start justify-center gap-4">
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry
          </p>

          <Image
            src="/news-img.png"
            alt=""
            width={874}
            height={432}
            className="mb-6 mt-6"
          />

          <h2 className="text-[var(--color-red)] text-[32px] font-medium">
            {title}
          </h2>

          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>
        </div>
      </div>
    </div>
  );
}
