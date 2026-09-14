/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Whatsapp from "./icons/Whatsapp";
import Telegram from "./icons/Telegram";
import { Button } from "@mui/material";
import Link from "next/link";

export default function Footer({ data }: any) {
  const { t } = useTranslation();
  return (
    <footer className="bg-(--color-black) mt-10 pt-14 pb-5.75">
      <div className="max-w-330 mx-auto text-center text-white">
        <div className="flex flex-col gap-10 items-center justify-center max-w-[660px] mx-auto">
          <img src="/logo.png" alt="Nurkeldi Logo" width={160} height={48} />

          <ul className="flex text-white items-center justify-center gap-8 flex-wrap">
            <li>
              <Link href="/#about-us">{t("header.menu.about")}</Link>
            </li>
            <li>
              <Link href="/#objects">{t("header.menu.objects")}</Link>
            </li>
            <li>
              <Link href="/#news">{t("header.menu.news")}</Link>
            </li>
            <li>
              <Link href="/#additional-info">
                {t("header.menu.additional")}
              </Link>
            </li>
            <li>
              <Link href="/#feedback">{t("header.menu.feedback")}</Link>
            </li>
            <li>
              <Link href="#contact">{t("header.menu.contact")}</Link>
            </li>
          </ul>

          <div className="flex items-center gap-1">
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

          <div className="flex items-center justify-center border-white pt-4 gap-4 text-xs border-t-[0.5px] w-full">
            {t("footer.rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}
