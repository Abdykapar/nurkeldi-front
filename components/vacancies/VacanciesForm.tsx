"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "@/components/elements/Input";
import RedButton from "@/components/buttons/RedButton";
import { getWebsiteVacancies, sendWebsiteResumes, VacancyItem } from "@/services/website.service";

export default function VacanciesForm() {
  const { t, i18n } = useTranslation();
  const [vacancies, setVacancies] = useState<VacancyItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchVacancies = async () => {
      const res = await getWebsiteVacancies(i18n.language);
      setVacancies(res?.vacancies ?? []);
    };

    fetchVacancies();
  }, [i18n.language]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      await sendWebsiteResumes(formData);
      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("Resume submit failed", err);
      setError(t("vacancies.form.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="vacancy-form" className="max-w-330 mx-auto mt-20 mb-20 px-4 md:px-0">
      <h2 className="text-center text-(--color-red) text-[28px] font-medium mb-10">
        {t("vacancies.form.title")}
      </h2>

      <form onSubmit={handleSubmit} className="max-w-140 mx-auto flex flex-col gap-4">
        <Input
          name="full_name"
          placeholder={t("vacancies.form.fullnamePlaceholder")}
          inputProps={{ required: true }}
        />

        <select
          name="vacancy"
          defaultValue=""
          className="w-full h-12 px-4 outline-0 bg-(--color-gray) rounded-lg text-[14px] text-gray-400"
        >
          <option value="" disabled>
            {t("vacancies.form.vacancyPlaceholder")}
          </option>
          {vacancies.map((vacancy) => (
            <option key={vacancy.id} value={vacancy.id}>
              {vacancy.position}
            </option>
          ))}
        </select>

        <Input name="position" placeholder={t("vacancies.form.positionPlaceholder")} />
        <Input
          name="phone"
          placeholder={t("vacancies.form.phonePlaceholder")}
          inputProps={{ type: "tel", required: true }}
        />

        <textarea
          name="comment"
          placeholder={t("vacancies.form.commentsPlaceholder")}
          rows={4}
          className="w-full p-4 outline-0 bg-(--color-gray) rounded-lg resize-none text-[14px] placeholder-gray-400"
        />

        <div className="relative w-full">
          <input type="file" id="resume-file" name="file" className="absolute inset-0 opacity-0 cursor-pointer" />
          <label
            htmlFor="resume-file"
            className="flex items-center justify-between w-full h-12 px-4 bg-(--color-gray) rounded-lg cursor-pointer text-gray-400 text-[14px]"
          >
            <span>{t("vacancies.form.attachFile")}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
            </svg>
          </label>
        </div>

        {error && <p className="text-(--color-red) text-[12px] w-full">{error}</p>}
        {success && <p className="text-green-600 text-[12px] w-full">{t("vacancies.form.success")}</p>}

        <div className="flex justify-center mt-2">
          <RedButton
            type="submit"
            disabled={loading}
            label={loading ? `${t("vacancies.form.submit")}...` : t("vacancies.form.submit")}
          />
        </div>
      </form>
    </section>
  );
}
