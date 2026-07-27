/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Comment from "./icons/Comment";
import SimpleSlider from "./elements/SimpleSlider";
import { useTranslation } from "react-i18next";

function FeedbackCard({ data }: { data: { name: string; avatar: { file: string }; text: string } }) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-4 p-4 border border-(--color-gray)">
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-start">
          <Image
            src={data?.avatar?.file}
            alt={data.name}
            width={32}
            height={32}
            style={{ borderRadius: "50%", objectFit: "cover", height: "32px" }}
          />
          <div className="text-(--color-black) text-[16px]">{data.name}</div>
        </div>
        <Comment />
      </div>
      <p className="text-(--color-black) text-[16px]">{data.text}</p>
    </div>
  );
}

export default function Feedback({ data }: any) {
  const { t } = useTranslation();
  return (
    <div className="max-w-330 mx-auto mt-20 md:mt-43 px-4 md:px-0" id="feedback">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center uppercase">{t("feedback")}</h2>
      {/* <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of
        type and scrambled it to make a type specimen book.
      </p> */}

      <div className="mt-8">
        <SimpleSlider slides={data} Content={FeedbackCard} slidesPerView={4} autoplayDelay={3000} />
      </div>
    </div>
  );
}
