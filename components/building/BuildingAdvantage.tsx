/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Bezopasnost from "../icons/Bezopasnost";
import Dvor from "../icons/Dvor";
import Gazifikatsiya from "../icons/Gazifikatsiya";
import Lift from "../icons/Lift";
import Parking from "../icons/Parking";
import Ploshadka from "../icons/Ploshadka";
import Shumoizolyasiya from "../icons/Shumoizolyasiya";
import Sport from "../icons/Sport";

const blockIcons: Record<string, React.ReactNode> = {
  closed_yard: <Dvor />,
  playground: <Ploshadka />,
  sports_ground: <Sport />,
  soundproofing: <Shumoizolyasiya />,
  access_control_security_system: <Bezopasnost />,
  underground_parking: <Parking />,
  high_speed_elevator: <Lift />,
  gasification: <Gazifikatsiya />
};

export default function BuildingAdvantage({ data }: any) {
  const { t } = useTranslation();

  const blockItems = Object.keys(blockIcons).map((code) => ({
    icon: blockIcons[code],
    label: t(`building.advantage.items.${code}`),
    code
  }));

  const advantageCodes = useMemo(() => data?.advantages?.map((a: any) => a?.icon) ?? [], [data]);
  const filteredItems = useMemo(
    () => blockItems.filter((b) => advantageCodes.includes(b.code)),
    [advantageCodes, blockItems]
  );

  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="advantage">
      <div className="flex justify-center gap-4 mt-37.5">
        <h2 className="text-(--color-red) text-[32px] font-medium">{t("building.advantage.title")}</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8 max-w-280 mx-auto">
        {filteredItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-4 p-4 w-[45%] sm:w-50 md:w-54.75">
            {item.icon}
            <span className="text-(--color-black) text-center text-[24px]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
