import Image from "next/image";
import React from "react";
import BlackButton from "./buttons/BlackButton";

function ObjectCard({ title, imageSrc }: { title: string; imageSrc: string }) {
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-2">
      <Image
        src={imageSrc}
        alt={title}
        width={429}
        height={265}
        style={{ borderRadius: "8px", objectFit: "cover" }}
      />
      <h3 className="text-[var(--color-red)] text-[24px]">{title}</h3>
      <div className="grid grid-cols-2 gap-2 text-[var(--color-black)] ">
        {/* <div className="flex justify-between items-center"> */}
        <p>Город: г. Ош</p>
        <p>Статус: Завершен</p>
        {/* </div>
        <div> */}
        <p>Здача: 2027 первый квартал</p>
        <p>Квартир осталось: 214</p>
        {/* </div> */}
      </div>

      <div className="flex justify-start mt-4">
        <BlackButton label="Подробнее" />
      </div>
    </div>
  );
}

export default function Objects() {
  return (
    <div className="max-w-[1320px] mx-auto mt-[80px] md:mt-[172px] px-4 md:px-0" id="objects">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">
        ОБЪЕКТЫ
      </h2>
      <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 mt-8">
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
        <ObjectCard title="ЖК «Город Солнца»" imageSrc="/about-us.png" />
      </div>
    </div>
  );
}
