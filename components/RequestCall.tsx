"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import RedButton from "./buttons/RedButton";
import RequestCallModal from "./modals/RequestCallModal";

export default function RequestCall() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <RedButton label={t("hero.orderCall")} onClick={() => setOpen(true)} />

      <RequestCallModal open={open} close={() => setOpen(false)} />
    </>
  );
}
