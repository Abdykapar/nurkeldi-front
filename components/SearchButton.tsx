"use client";

import React, { useState } from "react";
import IconButton from "./buttons/IconButton";
import SearchIcon from "./icons/SearchIcon";
import SearchModal from "./modals/SearchModal";

export default function SearchButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IconButton onClick={() => setOpen(true)}>
        <SearchIcon />
      </IconButton>

      <SearchModal open={open} close={() => setOpen(false)} />
    </>
  );
}
