"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const blockItems = [
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" },
  { value: "2", label: "Малоэтажных блока" },
];

export default function BuildingAbout() {
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="about-us">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mt-16">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-(--color-red) text-[32px] font-medium">
            О ЖИЛОМ КОМПЛЕКСЕ
          </h2>
          <p className="text-(--color-black)">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industrys standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="inline-flex rounded-[30px] bg-(--color-black) text-white py-2 px-4">
              1 ком от 32кв2 - 65кв2м
            </div>
            <div className="inline-flex rounded-[30px] bg-(--color-black) text-white py-2 px-4">
              1 ком от 32кв2 - 65кв2м
            </div>
            <div className="inline-flex rounded-[30px] bg-(--color-black) text-white py-2 px-4">
              1 ком от 32кв2 - 65кв2м
            </div>
            <div className="inline-flex rounded-[30px] bg-(--color-black) text-white py-2 px-4">
              1 ком от 32кв2 - 65кв2м
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center justify-center flex-col gap-4">
            <Image
              src="/about-us.png"
              alt="About Us"
              width={318}
              height={304}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
            <Image
              src="/about-us.png"
              alt="About Us"
              width={318}
              height={304}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
          </div>
          <div className="flex items-center justify-center flex-col gap-4">
            <Image
              src="/about-us.png"
              alt="About Us"
              width={318}
              height={304}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
            <Image
              src="/about-us.png"
              alt="About Us"
              width={318}
              height={304}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
            <Image
              src="/about-us.png"
              alt="About Us"
              width={318}
              height={304}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 mt-16">
        <h2 className="text-(--color-red) text-[32px] text-center font-medium">
          ГЕНЕРАЛЬНЫЙ ПЛАН (БЛОКИ)
        </h2>

        <Image
          src="/general-block.png"
          alt="General block"
          width={1320}
          height={656}
          style={{ objectFit: "cover", borderRadius: "8px" }}
          className="!h-[656px]"
        />
      </div>

      <div className="flex flex-col gap-8 mt-[150px]">
        <h2 className="text-(--color-red) text-[32px] text-center font-medium">
          АЛИНУР 3 В ЦИФРАХ
        </h2>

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
      </div>
    </div>
  );
}
