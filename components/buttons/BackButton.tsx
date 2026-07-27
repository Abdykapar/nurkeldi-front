"use client";

import React from "react";
import IconButton from "./IconButton";
import LeftCircleArrow from "../icons/LeftCircleArrow";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <IconButton onClick={() => router.back()}>
      <LeftCircleArrow />
    </IconButton>
  );
}
