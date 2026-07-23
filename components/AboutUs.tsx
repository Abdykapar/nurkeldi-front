/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React from "react";
import BackButton from "./buttons/BackButton";

export default function AboutUs({ data }: any) {
  const firstTwoImages = data?.intro_photos?.slice(0, 2) ?? [];
  const otherImages = data?.intro_photos?.slice(2, 5) ?? [];
  return (
    <div className="max-w-[1320px] mx-auto mt-[56px]" id="about-us">
      <div className="grid grid-cols-2 gap-8">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-[var(--color-red)] text-[32px] font-medium">{data?.main_text}</h2>
          <Image src="/logo-2.png" alt="About Us" width={240} height={96} />
          <p className="text-[var(--color-black)]">{data?.description}</p>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center justify-center flex-col gap-4">
            {firstTwoImages.map((i: any) => (
              <Image
                key={i.id}
                src={i.file}
                alt="About us"
                width={318}
                height={304}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
          <div className="flex items-center justify-center flex-col gap-4">
            {otherImages?.map((i: any) => (
              <Image
                key={i.id}
                src={i.file}
                alt="About Us"
                width={318}
                height={304}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
