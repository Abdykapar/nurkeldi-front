import Image from "next/image";
import ContactMap from "./ContactMap";
import { useTranslation } from "react-i18next";

function ContactCard({
  title,
  address,
  phone,
}: {
  title: string;
  address: string;
  phone: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-black text-[24px]">{title}</h3>
      <p className="text-black text-[16px]">{address}</p>
      <p className="text-black text-[16px]">{phone}</p>
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="max-w-330 mx-auto mt-20 md:mt-43 px-4 md:px-0" id="contact">
      <h2 className="text-(--color-red) text-[32px] font-medium text-center uppercase">{t("contact")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="flex flex-col gap-8">
          <ContactCard title="Ош адрес:" address="г. Бишкек, ул. Чуй 123" phone="+996 555 123 456" />
          <ContactCard
            title="Джалал-Абад адрес:"
            address="г. Бишкек, ул. Чуй 123, офис 456"
            phone="+996 555 654 321"
          />
        </div>

        {/* <ContactMap /> */}
      </div>
    </div>
  );
}
