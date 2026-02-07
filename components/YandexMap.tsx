"use client";
import * as React from "react";
import * as ReactDOM from "react-dom";
import { ReactifiedModule } from "@yandex/ymaps3-types/reactify/reactify";

type ReactifiedApi = ReactifiedModule<typeof ymaps3>;
import type { YMapLocationRequest } from "@yandex/ymaps3-types";

const LOCATION: YMapLocationRequest = {
  center: [37.623082, 55.75254], // starting position [lng, lat]
  zoom: 9, // starting zoom
};

const YandexMap = () => {
  const [reactifiedApi, setReactifiedApi] = React.useState<ReactifiedApi>();
  React.useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const init = async () => {
      const api = (window as typeof window & { ymaps3?: typeof ymaps3 }).ymaps3;
      if (!api) return;
      const [{ reactify }] = await Promise.all([
        api.import("@yandex/ymaps3-reactify"),
        api.ready,
      ]);
      if (!cancelled) {
        setReactifiedApi(reactify.bindTo(React, ReactDOM).module(api));
      }
    };

    const waitForApi = () => {
      if (cancelled) return;
      if ((window as typeof window & { ymaps3?: typeof ymaps3 }).ymaps3) {
        void init();
        return;
      }
      rafId = window.requestAnimationFrame(waitForApi);
    };

    waitForApi();

    return () => {
      cancelled = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  if (!reactifiedApi) {
    return null;
  }

  const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer } =
    reactifiedApi;

  return (
    <YMap location={LOCATION} style={{ width: "100%", height: "100%" }}>
      <YMapDefaultSchemeLayer />
      <YMapDefaultFeaturesLayer />
    </YMap>
  );
};

export default YandexMap;
