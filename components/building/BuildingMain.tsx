"use client";

import React, { useEffect, useState } from "react";
import Header from "../Header";
import WhiteButton from "../buttons/WhiteButton";
import BuildingAbout from "./BuildingAbout";
import BuildingAdvantage from "./BuildingAdvantage";
import { useRouter } from "next/router";
import { getWebsiteBuildingById } from "@/services/website.service";
import BuildingLocation from "./BuildingLocation";
import BuildingGallery from "./BuildingGallery";
import BuildingFiltering from "./BuildingFiltering";
import BuildingNearby from "./BuildingNearby";
import BuildingReport from "./BuildingReport";
import BuildingDocs from "./BuildingDocs";
import BuildingMedia from "./BuildingMedia";
import Footer from "../Footer";
import Contact from "../Contact";

const menus = [
  {
    name: "О жилом комплексе",
    link: "#about-it"
  },
  {
    name: "Преимущество",
    link: "#advantage"
  },
  {
    name: "Локация",
    link: "#location"
  },
  {
    name: "Планировки",
    link: "#plans"
  },
  {
    name: "Отчет",
    link: "#report"
  },
  {
    name: "Контакт",
    link: "#contact"
  }
];

export default function BuildingMain() {
  const router = useRouter();
  const id = router.query.id;

  const [data, setData] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const building = await getWebsiteBuildingById(id as string);
        setData(building);
      }
    };

    fetch();
  }, []);

  return (
    <>
      <div className="main-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="flex justify-between flex-col min-h-screen md:h-screen pb-10 md:pb-26">
            <Header menus={menus} />

            <div className="flex flex-col items-start justify-center gap-4 mt-8 md:mt-16 max-w-2xl">
              <h3 className="text-white text-2xl md:text-[32px] font-medium">АЛИНУР 3</h3>
              <p className="text-white text-base md:text-lg font-medium mb-4 md:mb-8">
                Опыт, профессионализм и современные технологии в каждом проекте. Мы создаём надёжные и
                эстетичные объекты, учитывая все ваши пожелания. Гарантируем качество, соблюдение сроков и
                индивидуальный подход!
              </p>
              <div className="flex flex-wrap gap-3">
                <WhiteButton label="Выбрать квартиру" />
                <WhiteButton styles="text-(--color-red)!" label="3D TOUR" />
                <WhiteButton label="Скачать презентацию" />
                <WhiteButton label="Онлайн камера" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BuildingAbout />
      <BuildingAdvantage />
      <BuildingLocation />
      <BuildingGallery />
      <BuildingFiltering />
      <BuildingNearby />
      <BuildingReport />
      <BuildingDocs />
      <BuildingMedia />
      <Contact />
      <Footer />
    </>
  );
}
