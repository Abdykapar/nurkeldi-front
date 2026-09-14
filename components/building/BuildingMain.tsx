/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import Header from "../Header";
import WhiteButton from "../buttons/WhiteButton";
import BuildingAbout from "./BuildingAbout";
import BuildingAdvantage from "./BuildingAdvantage";
import { useParams } from "next/navigation";
import {
  getWebsiteBuildingById,
  getWebsiteHome,
} from "@/services/website.service";
import BuildingLocation from "./BuildingLocation";
import BuildingGallery from "./BuildingGallery";
import BuildingFiltering from "./BuildingFiltering";
import BuildingNearby from "./BuildingNearby";
import BuildingReport from "./BuildingReport";
import BuildingDocs from "./BuildingDocs";
import BuildingMedia from "./BuildingMedia";
import Footer from "../Footer";
import Contact from "../Contact";
import { useTranslation } from "react-i18next";

export default function BuildingMain() {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();

  const [data, setData] = useState<any>(null);
  const [contact, setContact] = useState<any>(null);

  const menus = [
    {
      name: t("building.menu.about"),
      link: "#about-it",
    },
    {
      name: t("building.menu.advantage"),
      link: "#advantage",
    },
    {
      name: t("building.menu.location"),
      link: "#location",
    },
    {
      name: t("building.menu.plans"),
      link: "#plans",
    },
    {
      name: t("building.menu.report"),
      link: "#report",
    },
    {
      name: t("building.menu.contact"),
      link: "#contact",
    },
  ];

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const building = await getWebsiteBuildingById(id, i18n.language);
        setData(building);

        const data = await getWebsiteHome(i18n.language);
        setContact(data);
      }
    };

    fetch();
  }, [id]);

  return (
    <>
      <div
        className="main-component"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url(${data?.hero?.image?.file})`,
        }}
      >
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="flex justify-between flex-col min-h-screen md:h-screen pb-10 md:pb-26">
            <Header menus={menus} />

            <div className="flex flex-col items-start justify-center gap-4 mt-8 md:mt-16 max-w-2xl">
              <h3 className="text-white text-2xl md:text-[32px] font-medium">
                {data?.hero?.text}
              </h3>
              <p className="text-white text-base md:text-lg font-medium mb-4 md:mb-8">
                {data?.hero?.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <WhiteButton
                  href="#rooms"
                  label={t("building.chooseApartment")}
                />
                <WhiteButton
                  styles="text-(--color-red)!"
                  label={t("building.tour3d")}
                />
                {/* <WhiteButton label="Скачать презентацию" /> */}
                <WhiteButton
                  href="#documents"
                  label={t("building.documents")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BuildingAbout data={data} />
      {data?.advantages?.length > 0 && <BuildingAdvantage data={data} />}
      <BuildingLocation data={data} />
      <BuildingGallery data={data} />
      <BuildingFiltering buildingId={data?.data_source} />
      {data?.nearby?.length > 0 && <BuildingNearby data={data} />}
      {data?.construction_reports?.length > 0 && <BuildingReport data={data} />}
      {data?.documents?.length > 0 && <BuildingDocs data={data} />}
      {data?.media_links?.length > 0 && <BuildingMedia data={data} />}
      <Contact data={contact} />
      <Footer data={contact} />
    </>
  );
}
