/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import Pagination from "@mui/material/Pagination";
import BlackButton from "./buttons/BlackButton";
import { useTranslation } from "react-i18next";
import {
  BuildingListItem,
  getWebsiteBuildings,
} from "@/services/website.service";

function ObjectCard({
  title,
  imageSrc,
  city,
  status,
  handover,
  apartments_left,
  id,
}: {
  title: string;
  imageSrc: string;
  city: string;
  status: string;
  handover: string;
  apartments_left: string;
  id: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="rounded-lg overflow-hidden flex flex-col gap-2">
      <img
        src={imageSrc}
        alt={title}
        width={429}
        height={265}
        style={{
          borderRadius: "8px",
          objectFit: "cover",
          width: "100%",
          height: "265px",
        }}
      />
      <h3 className="text-[var(--color-red)] text-[24px]">{title}</h3>
      <div className="grid grid-cols-2 gap-2 text-[var(--color-black)] ">
        {/* <div className="flex justify-between items-center"> */}
        <p>
          {t("objectCard.city")} {city}
        </p>
        <p>
          {t("objectCard.status")} {status}
        </p>
        {/* </div>
        <div> */}
        <p>
          {t("objectCard.handover")} {handover}
        </p>
        <p>
          {t("objectCard.apartmentsLeft")} {apartments_left}
        </p>
        {/* </div> */}
      </div>

      <div className="flex justify-start mt-4">
        <BlackButton href={`/building/${id}`} label={t("objectCard.details")} />
      </div>
    </div>
  );
}

const PAGE_SIZE = 9;

export default function Objects() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<BuildingListItem[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    getWebsiteBuildings({
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
      lang: i18n.language,
    })
      .then((res) => {
        if (cancelled) return;
        setData(res?.results ?? []);
        setCount(res?.count ?? 0);
      })
      .catch((err) => console.error("Failed to load buildings", err));
    return () => {
      cancelled = true;
    };
  }, [page, i18n.language]);

  const totalPages = Math.ceil(count / PAGE_SIZE);

  const handlePageChange = (_: React.ChangeEvent<unknown>, p: number) => {
    setPage(p);
    document.getElementById("objects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="max-w-330 mx-auto mt-20 md:mt-43 px-4 md:px-0" id="objects">
      <h2 className="text-(--color-red) text-[24px] md:text-[32px] font-medium text-center uppercase">
        {t("objects")}
      </h2>
      {/* <p className="text-[var(--color-black)] mt-4 text-center max-w-[652px] mx-auto">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
        industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </p> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 mt-8">
        {data?.map((b: any) => (
          <ObjectCard
            id={b.id}
            key={b.id}
            title={b.name}
            imageSrc={b.cover}
            city={b.city}
            status={b.status}
            handover={b.handover}
            apartments_left={b.apartments_left}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-10">
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            sx={{
              "& .MuiPaginationItem-root": {
                color: "#333",
                fontSize: 15,
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "transparent",
                color: "#E31E24",
                fontWeight: 700,
              },
              "& .MuiPaginationItem-root:hover": {
                backgroundColor: "transparent",
                color: "#E31E24",
              },
            }}
            hidePrevButton
            hideNextButton
            shape="rounded"
          />
        </div>
      )}
    </div>
  );
}
