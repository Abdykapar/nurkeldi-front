"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import GreenButton from "./buttons/GreenButton";
import LoginModal from "./modals/LoginModal";

export default function LoginIn() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <GreenButton label={t("header.login")} onClick={() => setOpen(true)} />

      <LoginModal open={open} close={() => setOpen(false)} />
    </>
  );
}
