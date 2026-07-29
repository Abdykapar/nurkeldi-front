/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useTranslation } from "react-i18next";

const buildingTitle = "ЖК Алинур 3";
const mapUrl = `https://2gis.kg/bishkek/search/${encodeURIComponent(buildingTitle)}?m=74.5698%2C42.8746%2F16`;

export default function BuildingLocation({ data }: any) {
  const { t } = useTranslation();

  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="location">
      <div className="flex justify-center gap-4 mt-37.5">
        <h2 className="text-(--color-red) text-[32px] font-medium">{t("building.location.title")}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <p className="text-(--color-black) text-lg leading-7">{data?.location_text}</p>

        <div className="overflow-hidden rounded-lg h-105 bg-(--color-gray)">
          <iframe
            src={mapUrl}
            title={t("building.location.mapTitle", { title: buildingTitle })}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
