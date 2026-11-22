/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Header from "./Header";
import GrayButton from "./buttons/GrayButton";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Whatsapp from "./icons/Whatsapp";
import Telegram from "./icons/Telegram";
import AboutUs from "./AboutUs";
import Objects from "./Objects";
import News from "./News";
import AdditionalInfo from "./AdditionalInfo";
import Feedback from "./Feedback";
import Contact from "./Contact";
import Footer from "./Footer";
import { getWebsiteHome, HomeResponse } from "@/services/website.service";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@mui/material";
import LoginIn from "./LoginIn";
import { useAppSelector } from "@/store/hooks";

function LoginButton() {
  const user = useAppSelector((state) => state.auth.user);

  return user ? null : <LoginIn />;
}

export default function Main() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<HomeResponse | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getWebsiteHome(i18n.language);
      setData(data);
    };

    fetchData();
  }, []);

  const menus = [
    {
      name: t("header.menu.about"),
      link: "/#about-us",
    },
    {
      name: t("header.menu.objects"),
      link: "/#objects",
    },
    {
      name: t("header.menu.news"),
      link: "/#news",
    },
    {
      name: t("header.menu.additional"),
      link: "/#additional-info",
    },
    {
      name: t("header.menu.vacancy"),
      link: "/vacancies",
    },
    {
      name: t("header.menu.contact"),
      link: "/#contact",
    },
  ];

  const newsOnly = useMemo(
    () => data?.news?.filter((i: any) => !i.source),
    [data],
  );
  const additionalInfo = useMemo(
    () => data?.news?.filter((i: any) => i.source === "useful"),
    [data],
  );

  return (
    <>
      <div
        className="main-component"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${
            data?.main_image?.file
          })`,
        }}
      >
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="flex justify-between flex-col min-h-screen md:h-screen pb-10 md:pb-26">
            <Header menus={menus} />

            <div className="flex flex-col items-start justify-center gap-4 mt-16 max-w-2xl">
              <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold">
                {data?.main_text}
              </h1>
              <p className="text-white text-base md:text-lg font-medium mb-8">
                {data?.main_description}
              </p>
              <div className="flex gap-4">
                {/* <RequestCall /> */}
                {/* <RedButton label={t("header.login")} /> */}
                <LoginButton />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mt-8 md:mt-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div>
                  {data?.phones.map((ph) => (
                    <div key={ph} className="text-white text-lg font-medium">
                      {ph}
                    </div>
                  ))}
                </div>
                <div className="flex items-center">
                  <Button
                    sx={{ minWidth: "auto" }}
                    href={data?.socials?.facebook || "#"}
                    target="_blank"
                  >
                    <Facebook />
                  </Button>
                  <Button
                    sx={{ minWidth: "auto" }}
                    href={data?.socials?.instagram || "#"}
                    target="_blank"
                  >
                    <Instagram />
                  </Button>
                  <Button
                    sx={{ minWidth: "auto" }}
                    href={data?.socials?.whatsapp || "#"}
                    target="_blank"
                  >
                    <Whatsapp />
                  </Button>
                  <Button
                    sx={{ minWidth: "auto" }}
                    href={data?.socials?.telegram || "#"}
                    target="_blank"
                  >
                    <Telegram />
                  </Button>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-y-4">
                {data?.statistics?.map((st) => (
                  <div
                    key={st.label}
                    className="flex flex-col items-center justify-center gap-2 main-numbers"
                  >
                    <div className="text-white text-4xl font-medium">
                      {st.number}
                    </div>
                    <div className="text-white">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AboutUs data={data?.about} readMore={true} />
      <Objects data={data?.buildings ?? []} />
      {!!newsOnly?.length && <News data={newsOnly} />}
      {!!additionalInfo?.length && <AdditionalInfo data={additionalInfo} />}
      {!!data?.reviews?.length && <Feedback data={data.reviews} />}
      {/* <FAQ /> */}
      <Contact data={data} />
      <Footer data={data} />
    </>
  );
}
