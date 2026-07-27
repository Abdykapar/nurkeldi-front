/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useSwiper } from "swiper/react";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";
import SimpleSlider from "./elements/SimpleSlider";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

function InfoCard({
  title,
  description,
  Button
}: {
  title: string;
  description: string;
  Button?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col justify-between gap-4 p-4 bg-[var(--color-gray)] h-full min-h-[220px]">
      <div className="flex flex-col gap-4">
        <div className="text-[var(--color-black)] text-[24px]">{title}</div>
        <p className="text-[var(--color-black)]">{description}</p>
      </div>
      <div className="flex justify-end">{Button && Button}</div>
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

export default function AdditionalInfo({ data: infos }: any) {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <div className="max-w-330 mx-auto mt-20 md:mt-43 px-4 md:px-0" id="additional-info">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center uppercase">{t("additional")}</h2>

      <div className="mt-8">
        <SimpleSlider
          slides={infos}
          slidesPerView={3}
          NextPrevButtons={NextPrevButtons}
          Content={({ data }) => (
            <InfoCard
              title={data.title}
              description={data.description}
              Button={
                <IconButton onClick={() => router.push(`/news/${data.id}`)}>
                  <RightCircleArrow color="var(--color-black)" />
                </IconButton>
              }
            />
          )}
        />
      </div>
    </div>
  );
}
