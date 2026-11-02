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

const getClientLabel = (client: ClientWithUser) =>
  [client.data_source?.name, client.real_estate_object].filter(Boolean).join(" · ") ||
  client.deal_number ||
  client.full_name;

export default function ProfileGate() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const status = useAppSelector((state) => state.auth.status);
  const [clients, setClients] = useState<ClientWithUser[]>([]);
  const [activeClientId, setActiveClientId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clientInfo =
    clients.find((client) => client.id === (activeClientId ?? user?.client?.id)) ?? clients[0] ?? null;

  const menus = [
    { name: t("header.menu.about"), link: "/about" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.additional"), link: "/#additional-info" },
    { name: t("header.menu.feedback"), link: "/#feedback" },
    { name: t("header.menu.contact"), link: "/#contact" }
  ];

  useEffect(() => {
    if (!user?.client_ids?.length) return;

    let cancelled = false;

    // allSettled so one client failing to load doesn't hide the others.
    Promise.allSettled(user.client_ids.map(getClient)).then((results) => {
      if (cancelled) return;

      const failed = results.find((result) => result.status === "rejected");
      setClients(results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : [])));
      setError(
        failed ? (failed.reason instanceof ApiError ? failed.reason.statusText : t("profile.loadError")) : null
      );
    });

    return () => {
      cancelled = true;
    };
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

        {clients.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
            {clients.map((client) => (
              <button
                key={client.id}
                type="button"
                aria-pressed={client.id === clientInfo?.id}
                onClick={() => setActiveClientId(client.id)}
                className={`shrink-0 h-12 px-6 rounded-[30px] whitespace-nowrap cursor-pointer transition-all duration-300 ${
                  client.id === clientInfo?.id
                    ? "bg-(--color-red) text-white"
                    : "bg-(--color-gray) text-(--color-black) hover:bg-gray-300"
                }`}
              >
                {getClientLabel(client)}
              </button>
            ))}
          </div>
        )}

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
