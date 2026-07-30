import Image from "next/image";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { AboutResponse } from "@/services/website.service";

export default function AboutTeam({ data }: { data: AboutResponse | null }) {
  const { t } = useTranslation();
  const firstTwoImage = useMemo(() => data?.team?.photos.slice(0, 2) ?? [], [data]);
  const lastTwoImage = useMemo(() => data?.team?.photos.slice(2, 4) ?? [], [data]);
  return (
    <section className="max-w-330 mx-auto mt-20">
      <h2 className="text-center text-(--color-red) text-[28px] font-medium mb-12">{t("building.team.title")}</h2>

      <div className="grid grid-cols-2 gap-8 items-center">
        <p className="text-(--color-black)">{data?.team?.text}</p>

        <div className="flex gap-4">
          <div className="flex flex-col gap-4">
            {firstTwoImage.map((i) => (
              <Image
                key={i.file}
                src={i.file}
                alt={t("building.team.photoAlt")}
                width={300}
                height={200}
                className="rounded-lg object-cover"
              />
            ))}
          </div>
          <div className="flex flex-col gap-4 mt-8">
            {lastTwoImage.map((i) => (
              <Image
                key={i.file}
                src={i.file}
                alt={t("building.team.photoAlt")}
                width={300}
                height={200}
                className="rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
