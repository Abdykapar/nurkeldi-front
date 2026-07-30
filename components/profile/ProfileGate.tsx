"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import BackButton from "@/components/buttons/BackButton";
import ProfileInfo from "@/components/profile/ProfileInfo";
import ProfileChat from "@/components/profile/ProfileChat";
import ProfilePayments from "@/components/profile/ProfilePayments";
import { getClient, type ClientWithUser } from "@/services/user.service";
import { useAppSelector } from "@/store/hooks";
import { ApiError } from "@/services/errors";

export default function ProfileGate() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const status = useAppSelector((state) => state.auth.status);
  const [clientInfo, setClientInfo] = useState<ClientWithUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  const menus = [
    { name: t("header.menu.about"), link: "/about" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.additional"), link: "/#additional-info" },
    { name: t("header.menu.feedback"), link: "/#feedback" },
    { name: t("header.menu.contact"), link: "/#contact" }
  ];

  useEffect(() => {
    if (!user?.client) return;

    getClient(user.client.id)
      .then(setClientInfo)
      .catch((err) => {
        setError(err instanceof ApiError ? err.statusText : t("profile.loadError"));
      });
  }, [user, t]);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/");
  }, [status, router]);

  if (status === "loading") {
    return <div className="text-center py-20 text-gray-500">{t("profile.loading")}</div>;
  }

  if (status !== "authenticated") return null;

  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <Header menus={menus} />
        </div>
      </div>

      <div className="max-w-330 mx-auto px-4 md:px-6 py-10">
        <div className="flex items-center gap-4 mb-8">
          <BackButton />
          <h1 className="flex-1 text-center text-(--color-red) text-2xl tracking-widest">{t("profile.title")}</h1>
        </div>

        {error && <p className="text-center text-red-600 mb-4">{error}</p>}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
            <ProfileInfo data={clientInfo} />
            <ProfileChat />
          </div>

          <ProfilePayments paymentSchedule={clientInfo?.payment_schedules} />
        </div>
      </div>
    </>
  );
}
