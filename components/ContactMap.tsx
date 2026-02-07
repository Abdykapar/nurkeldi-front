import Script from "next/script";
import React from "react";
import YandexMap from "./YandexMap";

export default function ContactMap() {
  return (
    <>
      <div style={{ width: "100svw", height: "100svh" }}>
        <YandexMap />
      </div>
    </>
  );
}
