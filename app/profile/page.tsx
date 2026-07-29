"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackButton from "@/components/buttons/BackButton";
import ProfileInfo from "@/components/profile/ProfileInfo";
import ProfileChat from "@/components/profile/ProfileChat";
import ProfilePayments from "@/components/profile/ProfilePayments";
import { getClient } from "@/services/user.service";
import { useAppSelector } from "@/store/hooks";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const menus = [
  { name: "О Нас", link: "/about" },
  { name: "Объекты", link: "/#objects" },
  { name: "Новости", link: "/#news" },
  { name: "Услуги", link: "/#additional-info" },
  { name: "Отзывы", link: "/#feedback" },
  { name: "Контакты", link: "/#contact" }
];

const profileData = {
  fullName: "Иманалиева А",
  apartment: "47кв2м",
  complex: "Алинур 3",
  address: "Малашев 34 А",
  monthlyPayment: 68000,
  totalCost: 1500000,
  monthlyDebt: 68000,
  completionDate: "02.08.2025",
  deliveryDate: "02.08.2027",
  paymentCode: "222222",
  paid: 600000
};

export default function ProfilePage() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const status = useAppSelector((state) => state.auth.status);
  const [clientInfo, setClientInfo] = useState<any>({});

  const getUser = () => {
    if (user?.client)
      getClient(user.client?.id).then((res) => {
        setClientInfo(res);
      });
  };

  useEffect(() => {
    getUser();
  }, [user]);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/");
  }, [status, router]);

  if (status !== "authenticated") return null;

  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <Header menus={menus} />
        </div>
      </div>

      <div className="max-w-330 mx-auto px-4 md:px-6 py-10">
        {/* Page title */}
        <div className="flex items-center gap-4 mb-8">
          <BackButton />
          <h1 className="flex-1 text-center text-(--color-red) text-2xl tracking-widest">ЛИЧНЫЙ КАБИНЕТ</h1>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            <ProfileInfo data={clientInfo} />
            <ProfileChat />
            {/* <div className="rounded-xl overflow-hidden">
              <Image
                src="/general-block.png"
                alt="Стройка"
                width={860}
                height={220}
                className="w-full object-cover rounded-xl"
              />
            </div> */}
          </div>

          {/* Right column */}
          <ProfilePayments paymentSchedule={clientInfo?.payment_schedules} />
        </div>
      </div>

      <Footer />
    </>
  );
}
