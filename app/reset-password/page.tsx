"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Header from "@/components/Header";
import GreenButton from "@/components/buttons/GreenButton";
import Input from "@/components/elements/Input";
import Sms from "@/components/icons/Sms";
import { reset } from "@/services/auth.service";

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const menus = [
    { name: t("header.menu.about"), link: "/#about-us" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.contact"), link: "/#contact" }
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "");

    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      await reset(email);
      setSuccess(true);
    } catch (err) {
      console.error("Password reset request failed", err);
      setError(t("resetPasswordPage.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="pb-26">
            <Header menus={menus} />
          </div>
        </div>
      </div>

      <section className="max-w-330 mx-auto mt-20 mb-20 px-4 md:px-0">
        <h1 className="text-center text-(--color-red) text-[28px] font-medium mb-4">
          {t("resetPasswordPage.title")}
        </h1>
        <p className="max-w-140 mx-auto text-center text-gray-500 text-[14px] mb-10">
          {t("resetPasswordPage.description")}
        </p>

        {success ? (
          <div className="max-w-140 mx-auto flex flex-col items-center gap-6">
            <p className="text-green-600 text-[14px] text-center">{t("resetPasswordPage.success")}</p>
            <Link href="/" className="text-(--color-red) text-[14px]">
              {t("resetPasswordPage.backHome")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-140 mx-auto flex flex-col gap-4">
            <Input
              name="email"
              placeholder={t("resetPasswordPage.emailPlaceholder")}
              Suffix={Sms}
              inputProps={{ type: "email", required: true }}
            />

            {error && <p className="text-(--color-red) text-[12px] w-full">{error}</p>}

            <div className="flex justify-center mt-2">
              <GreenButton
                type="submit"
                disabled={loading}
                label={loading ? `${t("resetPasswordPage.submit")}...` : t("resetPasswordPage.submit")}
                styles="h-12 px-6 items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </form>
        )}
      </section>
    </>
  );
}
