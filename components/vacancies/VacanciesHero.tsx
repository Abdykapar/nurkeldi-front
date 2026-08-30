import Link from "next/link";
import { useTranslation } from "react-i18next";
import BackButton from "../buttons/BackButton";

export default function VacanciesHero() {
  const { t } = useTranslation();
  return (
    <section className="max-w-[1320px] mx-auto mt-[60px]">
      <div className="grid grid-cols-2 gap-12 items-start">
        <div>
          <BackButton />

          <p className="text-[var(--color-red)] text-[28px] font-semibold leading-tight mb-4">
            {t("vacancies.hero.eyebrow")}
          </p>

          <img
            src="/logo-2.png"
            alt="Nurkeldi Kurulush"
            width={160}
            height={48}
            className="mb-6"
          />

          <p className="text-gray-600 text-[15px] leading-relaxed">
            {t("vacancies.hero.description")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="relative w-full h-[340px]">
            <img
              src="/about-us.png"
              alt="Nurkeldi building"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative w-full h-[160px]">
              <img
                src="/about-us.png"
                alt="Nurkeldi building"
                className="absolute inset-0 w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="relative w-full h-[160px]">
              <img
                src="/about-us.png"
                alt="Nurkeldi building"
                className="absolute inset-0 w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
          <div className="relative w-full h-[160px]">
            <img
              src="/about-us.png"
              alt="Nurkeldi building"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="relative w-full h-[160px]">
            <img
              src="/about-us.png"
              alt="Nurkeldi building"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
