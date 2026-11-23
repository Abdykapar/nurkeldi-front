/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Header from "@/components/Header";
import AboutUs from "@/components/AboutUs";
import AboutManagement from "@/components/about/AboutManagement";
import AboutTeam from "@/components/about/AboutTeam";
import BuildingMedia from "@/components/building/BuildingMedia";
import BuildingGallery from "@/components/building/BuildingGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import {
  AboutResponse,
  getWebsiteAbout,
  getWebsiteHome,
} from "@/services/website.service";
import BuildingAwards from "@/components/building/BuildingAwards";

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<AboutResponse | null>(null);
  const [contact, setContact] = useState<any>(null);

  const menus = [
    { name: t("header.menu.about"), link: "/about" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.additional"), link: "/#additional-info" },
    { name: t("header.menu.feedback"), link: "/#feedback" },
    { name: t("header.menu.contact"), link: "/#contact" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const data = await getWebsiteAbout(i18n.language);
      setData(data);

      const _data = await getWebsiteHome(i18n.language);
      setContact(_data);
    };

    fetchData();
  }, []);
  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="pb-26">
            <Header menus={menus} />
          </div>
        </div>
      </div>

      <AboutUs back={true} data={data} />

      <div className="bg-(--color-black) mt-20 py-14 px-4 md:px-0">
        <div className="max-w-330 mx-auto grid grid-cols-2 md:flex md:items-center md:justify-around gap-6 md:gap-0">
          {data?.statistics?.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <span className="text-white text-[28px] md:text-[40px] font-medium">
                {s.number}
              </span>
              <span className="text-gray-400 text-sm md:text-[16px] text-center">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AboutManagement data={data} />
      <AboutTeam data={data} />
      {(data?.media?.length ?? 0) > 0 && (
        <BuildingMedia
          data={{ media_links: data?.media?.map((i) => i.link) ?? [] }}
        />
      )}
      {(data?.gallery?.length ?? 0) > 0 && <BuildingGallery data={data} />}
      {(data?.awards?.length ?? 0) > 0 && (
        <BuildingAwards
          data={data?.awards ?? []}
          title={t("building.awards.title")}
          document
        />
      )}
      {(data?.licenses?.length ?? 0) > 0 && (
        <BuildingAwards
          data={data?.licenses ?? []}
          title={t("building.licenses.title")}
          document
        />
      )}
      {(data?.certificates?.length ?? 0) > 0 && (
        <BuildingAwards
          data={data?.certificates ?? []}
          title={t("building.certificates.title")}
          document
        />
      )}
      <Contact data={contact} />
      <Footer data={contact} />
    </>
  );
}
