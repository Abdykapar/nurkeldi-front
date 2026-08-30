import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import GreenButton from "../buttons/GreenButton";
import Input from "../elements/Input";
import LabelWrapper from "../elements/LabelWrapper";
import EyeSlash from "../icons/EyeSlash";
import Sms from "../icons/Sms";
import TransitionModal from "./TransitionalModal";
import IconButton from "../buttons/IconButton";
import { getCurrentUser, login } from "@/services/auth.service";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials, setUser } from "@/store/authSlice";

export default function LoginModal({ open, close }: { open: boolean; close: () => void }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    setLoading(true);
    setError("");
    try {
      const { token, refresh } = await login(email, password);
      localStorage.setItem("auth", JSON.stringify({ token, refresh }));
      dispatch(setCredentials({ token, refresh }));
      dispatch(setUser(await getCurrentUser()));
      close();
    } catch (err) {
      console.error("Login failed", err);
      setError(t("login.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <TransitionModal open={open} onClose={close}>
      <form onSubmit={handleSubmit}>
        <div className="rounded min-w-88 flex flex-col px-4 py-6 gap-6 items-center text-[#303651]">
          <h3 className="text-[24px]">{t("login.title")}</h3>
          <LabelWrapper label={t("login.email")}>
            <Input name="email" placeholder={t("login.emailPlaceholder")} Suffix={Sms} />
          </LabelWrapper>
          <LabelWrapper label={t("login.password")}>
            <Input
              name="password"
              inputProps={{ type: show ? "text" : "password" }}
              placeholder={t("login.passwordPlaceholder")}
              Suffix={() => (
                <IconButton onClick={() => setShow(!show)}>
                  <EyeSlash />
                </IconButton>
              )}
            />
          </LabelWrapper>

          {error && <p className="text-(--color-red) text-[12px] w-full">{error}</p>}

          <div className="flex flex-col gap-4 w-full mt-4">
            <GreenButton
              label={loading ? t("login.submit") + "..." : t("login.submit")}
              disabled={loading}
              styles="rounded-[8px]! h-[48px] w-full items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            />

            <div className="text-[12px] flex gap-1">
              {t("login.forgotPassword")}
              <Link href="/reset-password" onClick={close} className="text-(--color-red)">
                {t("login.resetPassword")}
              </Link>
            </div>
          </div>
        </div>
      </form>
    </TransitionModal>
  );
}
