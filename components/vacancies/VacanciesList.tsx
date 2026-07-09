import BlackButton from "@/components/buttons/BlackButton";

const VACANCIES = [
  {
    position: "МЕНЕДЖЕР ПРОДАЖ",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing",
  },
  {
    position: "МЕНЕДЖЕР ПРОДАЖ",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing",
  },
  {
    position: "МЕНЕДЖЕР ПРОДАЖ",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing",
  },
];

export default function VacanciesList() {
  return (
    <section className="max-w-[1320px] mx-auto mt-[80px] px-4 md:px-0">
      <h2 className="text-center text-[var(--color-red)] text-[28px] font-medium mb-10">
        ВАКАНСИИ
      </h2>

      <div className="flex flex-col gap-4">
        {VACANCIES.map((vacancy, i) => (
          <div key={i} className="bg-gray-100 rounded-xl px-8 py-6">
            <p className="text-gray-400 text-[12px] mb-1">Должность</p>
            <p className="text-[var(--color-black)] text-[18px] font-semibold mb-4">
              {vacancy.position}
            </p>
            <p className="text-gray-400 text-[12px] mb-1">Условия</p>
            <p className="text-gray-600 text-[14px] leading-relaxed mb-5">
              {vacancy.description}
            </p>
            <BlackButton label="Отправить резюме" />
          </div>
        ))}
      </div>
    </section>
  );
}
