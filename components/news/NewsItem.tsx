import React from "react";
import BackButton from "../buttons/BackButton";
import Image from "next/image";

export default function NewsItem({
  title,
  description,
  cover
}: {
  title: string;
  description: string;
  cover: string;
}) {
  return (
    <div className="max-w-[1320px] mx-auto mt-[56px] px-4 md:px-0 relative" id="news-item">
      <div className="mb-4 md:mb-0 md:absolute md:left-0">
        <BackButton />
      </div>

      <div className="max-w-[874px] mx-auto flex flex-col items-start justify-center gap-4">
        <div className="flex flex-col items-start justify-center gap-4 p-2">
          {/* <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry
          </p> */}

          {cover && <Image src={cover} alt="" width={874} height={432} className="mb-6 mt-6" />}

          <h2 className="text-[var(--color-red)] text-[32px] font-medium">{title}</h2>

          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
