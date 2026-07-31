/* eslint-disable @typescript-eslint/no-explicit-any */
import { useTranslation } from "react-i18next";
import BlackButton from "@/components/buttons/BlackButton";

export default function VacanciesList({ data }: any) {
  const { t } = useTranslation();

  return (
    <section className="max-w-330 mx-auto mt-20 px-4 md:px-0">
      <h2 className="text-center text-(--color-red) text-[28px] font-medium mb-10">{t("vacancies.title")}</h2>

      <div className="flex flex-col gap-4">
        {data.map((vacancy: any, i: number) => (
          <div key={i} className="bg-gray-100 rounded-xl px-8 py-6">
            <p className="text-gray-400 text-[12px] mb-1">{t("vacancies.position")}</p>
            <p className="text-(--color-black) text-[18px] font-semibold mb-4">{vacancy.position}</p>
            <p className="text-gray-400 text-[12px] mb-1">{t("vacancies.requirements")}</p>
            <p className="text-gray-600 text-[14px] leading-relaxed mb-5">{vacancy.requirements}</p>
            <BlackButton href="#vacancy-form" label={t("vacancies.form.submit")} />
          </div>
        ))}
      </div>
    </section>
  );
}
