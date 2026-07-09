"use client";

import Bezopasnost from "../icons/Bezopasnost";
import Dvor from "../icons/Dvor";
import Gazifikatsiya from "../icons/Gazifikatsiya";
import Lift from "../icons/Lift";
import Parking from "../icons/Parking";
import Ploshadka from "../icons/Ploshadka";
import Shumoizolyasiya from "../icons/Shumoizolyasiya";
import Sport from "../icons/Sport";

const blockItems = [
  { icon: <Dvor />, label: "Закрытый Двор" },
  { icon: <Ploshadka />, label: "Детская площадка" },
  { icon: <Sport />, label: "Спортивная площадка" },
  {
    icon: <Shumoizolyasiya />,
    label: "Шумоизоляция",
  },
  {
    icon: <Bezopasnost />,
    label: "Система контроля  доступа и безопасности",
  },
  { icon: <Parking />, label: "Подземный паркинг" },
  { icon: <Lift />, label: "Скоростной лифт" },
  { icon: <Gazifikatsiya />, label: "Газификация" },
];

export default function BuildingAdvantage() {
  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="about-us">
      <div className="flex justify-center gap-4 mt-[150px]">
        <h2 className="text-(--color-red) text-[32px] font-medium">
          ПРЕИМУЩЕСТВO
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8 max-w-[1120px] mx-auto">
        {blockItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4 p-4 w-[45%] sm:w-[200px] md:w-[219px]"
          >
            {item.icon}
            <span className="text-(--color-black) text-center text-[24px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
