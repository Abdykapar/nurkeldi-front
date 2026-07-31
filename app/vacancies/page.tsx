/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Header from "@/components/Header";
import VacanciesList from "@/components/vacancies/VacanciesList";
import VacanciesForm from "@/components/vacancies/VacanciesForm";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { getWebsiteHome, getWebsiteVacancies } from "@/services/website.service";

export default function VacanciesPage() {
  const { i18n, t } = useTranslation();
  const [contact, setContact] = useState<any>(null);
  const [vacancies, setVacancies] = useState<any>(null);

  const menus = [
    {
      name: t("header.menu.about"),
      link: "/#about-us"
    },
    {
      name: t("header.menu.objects"),
      link: "/#objects"
    },
    {
      name: t("header.menu.news"),
      link: "/#news"
    },
    {
      name: t("header.menu.additional"),
      link: "/#additional-info"
    },
    {
      name: t("header.menu.vacancy"),
      link: "/vacancies"
    },
    {
      name: t("header.menu.contact"),
      link: "/#contact"
    }
  ];

  useEffect(() => {
    const fetch = async () => {
      const c = await getWebsiteHome(i18n.language);
      setContact(c);

      const v = await getWebsiteVacancies(i18n.language);
      setVacancies(v);
    };

    fetch();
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
      {/* <AboutUs back={true} title="ХОТИТЕ РАБОТАТЬ В" /> */}
      {/* <VacanciesHero /> */}
      <VacanciesList data={vacancies?.vacancies ?? []} />
      <VacanciesForm />
      <Contact data={contact} />
      <Footer data={contact} />
    </>
  );
}
