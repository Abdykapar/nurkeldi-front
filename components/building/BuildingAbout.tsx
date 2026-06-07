import Image from "next/image";
import React from "react";

export default function BuildingAbout() {
  return (
    <div className="max-w-330 mx-auto mt-14" id="about-us">
      <div className="grid grid-cols-2 gap-8 h-236">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-(--color-red) text-[32px] font-medium">О ЖИЛОМ КОМПЛЕКСЕ</h2>
          <p className="text-(--color-black)">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
            the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book. It has survived not only five centuries, but
            also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently
            with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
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

      <div className="flex flex-col gap-8 mt-100">
        <h2 className="text-(--color-red) text-[32px] text-center font-medium">О ЖИЛОМ КОМПЛЕКСЕ</h2>

        <Image
          src="/general-block.png"
          alt="General block"
          width={1320}
          height={656}
          style={{ objectFit: "cover", borderRadius: "8px" }}
        />
      </div>
    </div>
  );
}
