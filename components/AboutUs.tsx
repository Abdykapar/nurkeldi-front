"use client";

import { useTranslation } from "react-i18next";
import BlackButton from "./buttons/BlackButton";

// Deliberately minimal - matches only the fields this component reads, since
// callers pass three different shapes (AboutResponse, HomeResponse["about"],
// or nothing at all). `back`/`title` are accepted (existing callers already
// pass them) but unused - the component ignores them today, same as before.
type AboutUsData = {
  main_text?: string;
  description?: string;
  intro_photos?: { id: string; file: string }[];
};

export default function AboutUs({
  data,
  readMore,
}: {
  data?: AboutUsData | null;
  back?: boolean;
  title?: string;
  readMore?: boolean;
}) {
  const { t } = useTranslation();
  const firstTwoImages = data?.intro_photos?.slice(0, 2) ?? [];
  const otherImages = data?.intro_photos?.slice(2, 5) ?? [];
  return (
    <div className="max-w-330 mx-auto mt-14 px-4 md:px-0" id="about-us">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col items-start justify-center gap-4">
          <h2 className="text-(--color-red) text-[26px] md:text-[32px] font-medium">
            {data?.main_text}
          </h2>
          <img
            src="/logo-2.png"
            alt="About Us"
            width={240}
            height={96}
            className="max-w-full h-auto"
          />
          <p className="text-(--color-black)">{data?.description}</p>
          {readMore && (
            <div className="flex justify-start mt-4">
              <BlackButton href={`/about`} label={t("building.readMore")} />
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <div className="flex items-center justify-center flex-col gap-4 flex-1">
            {firstTwoImages.map((i) => (
              <img
                key={i.id}
                src={i.file}
                alt="About us"
                width={318}
                height={304}
                className="w-full h-auto aspect-[318/304]"
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
          <div className="flex items-center justify-center flex-col gap-4 flex-1">
            {otherImages?.map((i) => (
              <img
                key={i.id}
                src={i.file}
                alt="About Us"
                width={318}
                height={304}
                className="w-full h-auto aspect-[318/304]"
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
