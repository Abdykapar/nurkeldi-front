/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { getWebsiteHome, getWebsiteNewsById } from "@/services/website.service";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "../Header";
import NewsItem from "./NewsItem";
import Contact from "../Contact";
import Footer from "../Footer";
import { useTranslation } from "react-i18next";

type NewsData = {
  title: string;
  description: string;
  cover: {
    file: string;
  };
};

export default function NewsContent() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();

  const menus = [
    { name: t("header.menu.about"), link: "/about" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.additional"), link: "/#additional-info" },
    { name: t("header.menu.feedback"), link: "/#feedback" },
    { name: t("header.menu.contact"), link: "/#contact" }
  ];

  const [data, setData] = useState<NewsData | null>(null);
  const [contact, setContact] = useState<any>(null);

  useEffect(() => {
    const fetch = async () => {
      const _data = await getWebsiteNewsById(id, i18n.language);
      setData(_data);

      const data = await getWebsiteHome(i18n.language);
      setContact(data);
    };

    fetch();
  }, [id]);

  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div>
            <Header menus={menus} />
          </div>
        </div>
      </div>
      <NewsItem
        title={data?.title ?? ""}
        description={data?.description ?? ""}
        cover={data?.cover?.file ?? ""}
      />

      <Contact data={contact} />
      <Footer data={contact} />
    </>
  );
}
