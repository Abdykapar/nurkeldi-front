"use client";

import { useState } from "react";
import RedButton from "./buttons/RedButton";
import RequestCallModal from "./modals/RequestCallModal";

export default function RequestCall() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <RedButton label="Заказать звонок" onClick={() => setOpen(true)} />

      <RequestCallModal open={open} close={() => setOpen(false)} />
    </>
  );
}
