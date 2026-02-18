"use client";

import { useState } from "react";
import GreenButton from "./buttons/GreenButton";
import LoginModal from "./modals/LoginModal";

export default function LoginIn() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <GreenButton label="Войти" onClick={() => setOpen(true)} />

      <LoginModal open={open} close={() => setOpen(false)} />
    </>
  );
}
