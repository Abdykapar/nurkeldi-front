"use client";

import Input from "@/components/elements/Input";
import RedButton from "@/components/buttons/RedButton";

export default function VacanciesForm() {
  return (
    <section className="max-w-[1320px] mx-auto mt-[80px] mb-[80px] px-4 md:px-0">
      <h2 className="text-center text-[var(--color-red)] text-[28px] font-medium mb-10">
        ОТПРАВИТЬ РЕЗЮМЕ
      </h2>

      <div className="max-w-[560px] mx-auto flex flex-col gap-4">
        <Input name="fullname" placeholder="Ваше ФИО" />
        <Input name="position" placeholder="Должность" />
        <Input name="phone" placeholder="Номер телефона" inputProps={{ type: "tel" }} />

        <textarea
          name="comments"
          placeholder="Комментарии"
          rows={4}
          className="w-full p-4 outline-0 bg-(--color-gray) rounded-lg resize-none text-[14px] placeholder-gray-400"
        />

        <div className="relative w-full">
          <input
            type="file"
            id="resume-file"
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <label
            htmlFor="resume-file"
            className="flex items-center justify-between w-full h-12 px-4 bg-(--color-gray) rounded-lg cursor-pointer text-gray-400 text-[14px]"
          >
            <span>Прикрепить файл</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
            </svg>
          </label>
        </div>

        <div className="flex justify-center mt-2">
          <RedButton label="Отправить резюме" />
        </div>
      </div>
    </section>
  );
}
