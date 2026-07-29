/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

const blockItems = [
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" }
];

export default function BuildingAbout({ data }: any) {
  const { t } = useTranslation();
  const firstTwo = useMemo(() => data?.description?.photos?.slice(0, 2), [data]);
  const lastThree = useMemo(() => data?.description?.photos?.slice(2, 5), [data]);
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="about-it">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mt-16">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-(--color-red) text-[32px] font-medium">{t("building.about.title")}</h2>
          <p className="text-(--color-black)">{data?.description?.text}</p>
          <div className="flex flex-wrap gap-6">
            {data?.description?.info?.map((d: any) => (
              <div key={d} className="inline-flex rounded-[30px] bg-(--color-black) text-white py-2 px-4">
                {d}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center justify-center flex-col gap-4">
            {firstTwo?.map((i: any) => (
              <Image
                key={i.file_name}
                src={i.file}
                alt={t("building.about.imageAlt")}
                width={318}
                height={304}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
          <div className="flex items-center justify-center flex-col gap-4">
            {lastThree?.map((i: any) => (
              <Image
                key={i.file_name}
                src={i.file}
                alt={t("building.about.imageAlt")}
                width={318}
                height={304}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
        </div>
      </div>

      {data?.master_plan?.file && (
        <div className="flex flex-col gap-8 mt-16" id="plans">
          <h2 className="text-(--color-red) text-[32px] text-center font-medium">
            {t("building.about.masterPlanTitle")}
          </h2>

          <Image
            src={data?.master_plan?.file}
            alt={t("building.about.masterPlanAlt")}
            width={1320}
            height={656}
            style={{ objectFit: "cover", borderRadius: "8px" }}
            className="h-164!"
          />
        </div>
      )}

      {/* <div className="flex flex-col gap-8 mt-37.5">
        <h2 className="text-(--color-red) text-[32px] text-center font-medium">АЛИНУР 3 В ЦИФРАХ</h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={4}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="w-full mt-8"
        >
          {blockItems.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="h-52 relative rounded-lg flex items-center justify-center text-white">
                <Image
                  src="/general-block.png"
                  alt="General block"
                  fill
                  className="object-cover rounded-[8px]"
                />
                <div className="w-full absolute bottom-0 left-0 right-0 rounded-lg bg-gradient-to-b from-transparent to-black">
                  <div className="flex flex-col p-4">
                    <div className="text-[96px] leading-none">{item.value}</div>
                    <div className="text-[24px]">{item.label}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div> */}
    </div>
  );
}
