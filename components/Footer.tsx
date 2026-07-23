"use client";

import Image from "next/image";
import React from "react";
import { useTranslation } from "react-i18next";
import IconButton from "./buttons/IconButton";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Whatsapp from "./icons/Whatsapp";
import Telegram from "./icons/Telegram";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[var(--color-black)] mt-10 pt-[56px] pb-[23px]">
      <div className="max-w-[1320px] mx-auto text-center text-white">
        <div className="flex flex-col gap-[40px] items-center justify-center max-w-[554px] mx-auto">
          <Image src="/logo.png" alt="Nurkeldi Logo" width={160} height={48} />

          <ul className="flex text-white items-center justify-center gap-8">
            <li>
              <a href="#about-us">{t("header.menu.about")}</a>
            </li>
            <li>
              <a href="#objects">{t("header.menu.objects")}</a>
            </li>
            <li>
              <a href="#news">{t("header.menu.news")}</a>
            </li>
            <li>
              <a href="#additional-info">{t("header.menu.additional")}</a>
            </li>
            <li>
              <a href="#feedback">{t("header.menu.feedback")}</a>
            </li>
            <li>
              <a href="#contact">{t("header.menu.contact")}</a>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <IconButton>
              <Facebook />
            </IconButton>
            <IconButton>
              <Instagram />
            </IconButton>
            <IconButton>
              <Whatsapp />
            </IconButton>
            <IconButton>
              <Telegram />
            </IconButton>
          </div>

          <div className="flex items-center justify-center border-white pt-4 gap-4 text-xs border-t-[0.5px] w-full">
            {t("footer.rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}
