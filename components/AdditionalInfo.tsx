import Image from "next/image";
import React from "react";
import BlackButton from "./buttons/BlackButton";
import IconButton from "./buttons/IconButton";
import LeftCircleArrow from "./icons/LeftCircleArrow";
import RightCircleArrow from "./icons/RightCircleArrow";

function InfoCard({
  title,
  description,
  Button,
  styles,
}: {
  title: string;
  description: string;
  Button?: React.ReactNode;
  styles?: object;
}) {
  return (
    <div
      className={`rounded-lg overflow-hidden flex flex-col justify-between gap-4 p-4 bg-[var(--color-gray)]`}
      style={styles}
    >
      <div className="flex flex-col gap-4">
        <div className="text-[var(--color-black)] text-[24px]">{title}</div>
        <p className="text-[var(--color-black)]">{description}</p>
      </div>
      <div className="flex justify-end">{Button && Button}</div>
    </div>
  );
}

export default function AdditionalInfo() {
  return (
    <div className="max-w-[1320px] mx-auto mt-[80px] md:mt-[172px] px-4 md:px-0" id="additional-info">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">
        ПОЛЕЗНОЕ
      </h2>

      <div className="additional-info">
        <InfoCard
          title="Бартер"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
          styles={{ gridArea: "barter" }}
          Button={
            <IconButton>
              <RightCircleArrow color="var(--color-black)" />
            </IconButton>
          }
        />
        <InfoCard
          title="FAQ"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
          styles={{ gridArea: "faq" }}
          Button={
            <IconButton>
              <RightCircleArrow color="var(--color-black)" />
            </IconButton>
          }
        />
        <InfoCard
          title="Вакансии"
          styles={{ gridArea: "vacancies" }}
          description=""
          Button={
            <IconButton>
              <RightCircleArrow color="var(--color-black)" />
            </IconButton>
          }
        />

        <div
          className="rounded-lg overflow-hidden flex flex-col justify-between gap-4 p-4 bg-[url('/about-us.png')] bg-cover bg-center"
          style={{ gridArea: "gallery" }}
        >
          <div className="text-white text-[24px]">Галерея</div>

          <div className="flex justify-end">
            <IconButton>
              <RightCircleArrow color="var(--color-white)" />
            </IconButton>
          </div>
        </div>

        <InfoCard
          title="Рассрочка 0%"
          styles={{ gridArea: "rassrochka" }}
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        />

        <InfoCard
          title="Документации"
          styles={{ gridArea: "docs" }}
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
          Button={
            <IconButton>
              <RightCircleArrow color="var(--color-black)" />
            </IconButton>
          }
        />

        <InfoCard
          title="Онлайн камера"
          styles={{ gridArea: "camera" }}
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
          Button={
            <IconButton>
              <RightCircleArrow color="var(--color-black)" />
            </IconButton>
          }
        />
      </div>
    </div>
  );
}
