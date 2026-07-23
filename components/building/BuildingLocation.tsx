import React from "react";

const buildingTitle = "ЖК Алинур 3";
const mapUrl = `https://2gis.kg/bishkek/search/${encodeURIComponent(
  buildingTitle,
)}?m=74.5698%2C42.8746%2F16`;

export default function BuildingLocation() {
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="location">
      <div className="flex justify-center gap-4 mt-[150px]">
        <h2 className="text-(--color-red) text-[32px] font-medium">ЛОКАЦИЯ</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <p className="text-(--color-black) text-lg leading-7">
          {buildingTitle} расположен в удобной городской локации с быстрым
          доступом к основным маршрутам, социальным объектам и инфраструктуре
          района.
        </p>

        <div className="overflow-hidden rounded-lg h-[420px] bg-(--color-gray)">
          <iframe
            src={mapUrl}
            title={`2GIS карта ${buildingTitle}`}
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
