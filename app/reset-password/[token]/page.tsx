"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import GreenButton from "@/components/buttons/GreenButton";
import Input from "@/components/elements/Input";
import IconButton from "@/components/buttons/IconButton";
import EyeSlash from "@/components/icons/EyeSlash";
import { confirmPassword } from "@/services/auth.service";
import { useAppDispatch } from "@/store/hooks";
import { clearAuth } from "@/store/authSlice";

export default function SetPasswordPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { token } = useParams<{ token: string }>();

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeat, setShowRepeat] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const menus = [
    { name: t("header.menu.about"), link: "/#about-us" },
    { name: t("header.menu.objects"), link: "/#objects" },
    { name: t("header.menu.news"), link: "/#news" },
    { name: t("header.menu.contact"), link: "/#contact" }
  ];

  useEffect(() => {
    if (!success) return;

    const timeout = setTimeout(() => router.push("/"), 2000);
    return () => clearTimeout(timeout);
  }, [success, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const password = String(formData.get("password") ?? "");
    const repeatPassword = String(formData.get("repeat_password") ?? "");

    setError("");

    if (password !== repeatPassword) {
      setError(t("setPasswordPage.mismatch"));
      return;
    }

    setLoading(true);
    try {
      await confirmPassword({ password, token: String(token) });
      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      dispatch(clearAuth());
      setSuccess(true);
    } catch (err) {
      console.error("Password confirm failed", err);
      setError(t("setPasswordPage.error"));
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
          {t("setPasswordPage.title")}
        </h1>
        <p className="max-w-140 mx-auto text-center text-gray-500 text-[14px] mb-10">
          {t("setPasswordPage.description")}
        </p>

        {success ? (
          <p className="max-w-140 mx-auto text-green-600 text-[14px] text-center">
            {t("setPasswordPage.success")}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-140 mx-auto flex flex-col gap-4">
            <Input
              name="password"
              placeholder={t("setPasswordPage.passwordPlaceholder")}
              inputProps={{ type: showPassword ? "text" : "password", required: true, minLength: 8 }}
              Suffix={() => (
                <IconButton type="button" onClick={() => setShowPassword((v) => !v)}>
                  <EyeSlash />
                </IconButton>
              )}
            />

            <Input
              name="repeat_password"
              placeholder={t("setPasswordPage.repeatPasswordPlaceholder")}
              inputProps={{ type: showRepeat ? "text" : "password", required: true, minLength: 8 }}
              Suffix={() => (
                <IconButton type="button" onClick={() => setShowRepeat((v) => !v)}>
                  <EyeSlash />
                </IconButton>
              )}
            />

            {error && <p className="text-(--color-red) text-[12px] w-full">{error}</p>}

            <div className="flex justify-center mt-2">
              <GreenButton
                type="submit"
                disabled={loading}
                label={loading ? `${t("setPasswordPage.submit")}...` : t("setPasswordPage.submit")}
                styles="h-12 px-6 items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </form>
        )}
      </section>
    </>
  );
}
