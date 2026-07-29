/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BentoGallery from "@/components/BentoGallery";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export default function BuildingGallery({ data }: any) {
  const { t } = useTranslation();
  const galleryImages = useMemo(
    () => data?.gallery?.map((g: any) => ({ src: g.file, alt: "" })) ?? [],
    [data]
  );
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="gallery">
      <div className="flex justify-center mt-37.5 mb-8">
        <h2 className="text-(--color-red) text-[32px] font-medium">{t("building.gallery.title")}</h2>
      </div>

      <BentoGallery images={galleryImages} />
    </div>
  );
}
