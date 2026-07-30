import Image from "next/image";
import { useTranslation } from "react-i18next";
import type { AboutResponse } from "@/services/website.service";

export default function AboutManagement({ data }: { data: AboutResponse | null }) {
  const { t } = useTranslation();
  return (
    <section className="mt-20 py-20 relative">
      <div className="max-w-330 mx-auto px-4 md:px-0">
        <h2 className="text-center text-(--color-red) text-[28px] font-medium mb-12">{t("building.management.title")}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data?.management?.members?.map((person, index) => (
            <div
              key={person.title}
              className={`flex gap-4 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              <Image src={person.photo?.file} alt={person.title} width={318} height={448} />
              <div className="px-6 flex flex-col justify-center">
                <p className="text-white text-[24px]">{person.title}</p>
                <p className="text-gray-400 text-[16px] mt-2">{person.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 absolute bottom-0 left-0 w-full h-[60%] z-[-1]">
        <div className="bg-[#2C2C2C] flex-1 rounded"></div>
        <div className="bg-[#2C2C2C] flex-1 rounded"></div>
      </div>
    </section>
  );
}
