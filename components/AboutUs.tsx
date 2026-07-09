import Image from "next/image";
import React from "react";
import BackButton from "./buttons/BackButton";

export default function AboutUs({
  back,
  title,
}: {
  back?: boolean;
  title?: string;
}) {
  return (
    <div className="max-w-[1320px] mx-auto mt-[56px] px-4 md:px-0" id="about-us">
      <div className="relative mb-[-56px]">{back && <BackButton />}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 md:py-0 md:h-[944px]">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-[var(--color-red)] text-[32px] font-medium">
            {title || "О НАС"}
          </h2>
          <Image src="/logo-2.png" alt="About Us" width={240} height={96} />
          <p className="text-[var(--color-black)]">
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
    </div>
  );
}
