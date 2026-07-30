/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import ContactMap from "./ContactMap";
import { useTranslation } from "react-i18next";

function ContactCard({ title, address, phone }: { title: string; address: string; phone: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-black text-[24px]">{title}</h3>
      <p className="text-black text-[16px]">{address}</p>
      <p className="text-black text-[16px]">{phone}</p>
    </div>
  );
}

export default function Contact({ data }: any) {
  const { t } = useTranslation();
  return (
    <div className="max-w-330 mx-auto mt-20 md:mt-43 px-4 md:px-0" id="contact">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center uppercase">{t("contact")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="flex flex-col gap-8">
          <ContactCard
            title={data?.contacts_title_1}
            address={data?.contacts_text_1}
            phone={data?.contacts_phone_1}
          />
          <ContactCard
            title={data?.contacts_title_2}
            address={data?.contacts_text_2}
            phone={data?.contacts_phone_2}
          />
        </div>

        {/* <ContactMap /> */}
      </div>
    </div>
  );
}
