import Link from "next/link";
import BackButton from "../buttons/BackButton";

export default function VacanciesHero() {
  return (
    <section className="max-w-[1320px] mx-auto mt-[60px]">
      <div className="grid grid-cols-2 gap-12 items-start">
        <div>
          <BackButton />

          <p className="text-[var(--color-red)] text-[28px] font-semibold leading-tight mb-4">
            ХОТИТЕ РАБОТАТЬ В
          </p>

          <img
            src="/logo-2.png"
            alt="Nurkeldi Kurulush"
            width={160}
            height={48}
            className="mb-6"
          />

          <p className="text-gray-600 text-[15px] leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book. It has survived
            not only five centuries, but also the leap into electronic
            typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum
            passages, and more recently with desktop publishing software like
            Aldus PageMaker including versions of Lorem Ipsum.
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
