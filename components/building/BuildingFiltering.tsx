/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import Pagination from "@mui/material/Pagination";
import { styled } from "@mui/material/styles";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination as SwiperPagination } from "swiper/modules";
import { useTranslation } from "react-i18next";
import {
  apartmentsList,
  ApartmentInterface,
  apartmentsFilterOptions,
} from "@/services/apartment.service";

/* ─── Styled buttons ─────────────────────────────────────────────────────── */

const FilterBtn = styled(Button)<{ active?: boolean }>(({ active }) => ({
  minWidth: 56,
  height: 40,
  borderRadius: 20,
  padding: "0 16px",
  border: `1.5px solid ${active ? "#E31E24" : "#ccc"}`,
  color: active ? "#E31E24" : "#333",
  backgroundColor: "transparent",
  fontWeight: 500,
  fontSize: 14,
  textTransform: "inherit",
  "&:hover": {
    borderColor: "#E31E24",
    color: "#E31E24",
    backgroundColor: "transparent",
  },
}));

/* ─── Constants ──────────────────────────────────────────────────────────── */

const PER_PAGE = 8;
const MAX_PRICE = 10_000_000;

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function BuildingFiltering({
  buildingId,
}: {
  buildingId?: string;
}) {
  const { t } = useTranslation();
  const [rooms, setRooms] = useState<string>("all");
  const [block, setBlock] = useState<string>("all");
  const [price, setPrice] = useState<number>(MAX_PRICE);
  const [appliedPrice, setAppliedPrice] = useState<number>(MAX_PRICE);
  const [page, setPage] = useState(1);
  const [filterOptions, setFilterOptions] = useState<any>(null);
  const [apartments, setApartments] = useState<ApartmentInterface[]>([]);
  const [count, setCount] = useState(0);

  // const roomOptions = [
  //   { label: t("building.filtering.all"), value: "all" },
  //   { label: "1", value: "1" },
  //   { label: "2", value: "2" },
  //   { label: "3", value: "3" },
  //   { label: "4", value: "4" }
  // ];

  // const blockOptions = [
  //   { label: t("building.filtering.all"), value: "all" },
  //   { label: t("building.filtering.blockShort.a"), value: "a" },
  //   { label: t("building.filtering.blockShort.b"), value: "b" },
  //   { label: t("building.filtering.blockShort.v"), value: "v" }
  // ];

  const formatPrice = (val: number) => val.toLocaleString("ru-RU");

  useEffect(() => {
    if (!buildingId) return;
    apartmentsList({
      data_source: buildingId,
      room: rooms !== "all" ? Number(rooms) : undefined,
      block: block !== "all" ? block : undefined,
      max_price: appliedPrice,
      limit: PER_PAGE,
      offset: (page - 1) * PER_PAGE,
    }).then((res) => {
      setApartments(res.results);
      setCount(res.count);
    });
  }, [buildingId, rooms, block, appliedPrice, page]);

  useEffect(() => {
    if (!buildingId) return;
    apartmentsFilterOptions({ data_source: buildingId }).then((res: any) => {
      setFilterOptions(res);
      setPrice(res.max_price ?? MAX_PRICE);
      setAppliedPrice(res.max_price ?? MAX_PRICE);
    });
  }, [buildingId]);

  const blockOptions = useMemo(
    () => [
      { label: t("building.filtering.all"), value: "all" },
      ...(filterOptions?.blocks?.map((b: string) => ({ label: b, value: b })) ??
        []),
    ],
    [t, filterOptions],
  );

  const roomOptions = useMemo(
    () => [
      { label: t("building.filtering.all"), value: "all" },
      ...(filterOptions?.rooms?.map((b: string) => ({ label: b, value: b })) ??
        []),
    ],
    [t, filterOptions],
  );

  const totalPages = Math.max(1, Math.ceil(count / PER_PAGE));

  const handleRooms = (value: string) => {
    setRooms(value);
    setPage(1);
  };

  const handleBlock = (value: string) => {
    setBlock(value);
    setPage(1);
  };

  const handleClear = () => {
    setRooms("all");
    setBlock("all");
    setPrice(filterOptions?.max_price ?? MAX_PRICE);
    setAppliedPrice(filterOptions?.max_price ?? MAX_PRICE);
    setPage(1);
  };

  const handleFilter = () => {
    setAppliedPrice(price);
    setPage(1);
  };

  return (
    <div className="max-w-330 mx-auto px-4 md:px-0" id="rooms">
      {/* Title */}
      <div className="flex justify-center mt-37.5 mb-8">
        <h2 className="text-(--color-red) text-[32px] font-medium">
          {t("building.filtering.title")}
        </h2>
      </div>

      {/* Filter box */}
      <div className="border border-gray-200 rounded-2xl px-8 py-6 bg-[#EEEFF2]">
        <h3 className="text-center text-[18px] font-medium mb-5 tracking-widest">
          {t("building.filtering.filterLabel")}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-[auto_auto_1fr] gap-x-10 gap-y-4 items-start">
          {/* Rooms */}
          <div>
            <p className="text-sm text-gray-500 mb-2">
              {t("building.filtering.room")}
            </p>
            <div className="flex gap-2 items-center flex-wrap">
              {roomOptions.map((opt) => (
                <FilterBtn
                  key={opt.value}
                  active={rooms === opt.value}
                  onClick={() => handleRooms(opt.value)}
                  disableRipple
                >
                  {opt.label}
                </FilterBtn>
              ))}
            </div>
          </div>

          {/* Block */}
          <div>
            <p className="text-sm text-gray-500 mb-2">
              {t("building.filtering.block")}
            </p>
            <div className="flex gap-2 items-center">
              {blockOptions.map((opt) => (
                <FilterBtn
                  key={opt.value}
                  active={block === opt.value}
                  onClick={() => handleBlock(opt.value)}
                  disableRipple
                >
                  {opt.label}
                </FilterBtn>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm text-gray-500">
                {t("building.filtering.price")}
              </p>
              <p className="text-sm font-medium">
                {t("building.filtering.upTo", { price: formatPrice(price) })}
              </p>
            </div>
            <Slider
              value={price}
              min={0}
              max={filterOptions?.max_price ?? MAX_PRICE}
              step={50_000}
              onChange={(_, val) => setPrice(val as number)}
              sx={{
                color: "#E31E24",
                "& .MuiSlider-thumb": {
                  width: 18,
                  height: 18,
                  "&:hover, &.Mui-focusVisible": {
                    boxShadow: "0 0 0 8px rgba(227,30,36,0.16)",
                  },
                },
                "& .MuiSlider-rail": { opacity: 0.3 },
              }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-gray-500">
            {t("building.filtering.totalApartments", { count })}
          </p>
          <div className="flex gap-3">
            <Button
              variant="contained"
              onClick={handleClear}
              disableRipple
              sx={{
                backgroundColor: "#1a1a1a",
                color: "#fff",
                borderRadius: 20,
                paddingX: 4,
                textTransform: "none",
                fontWeight: 500,
                "&:hover": { backgroundColor: "#333" },
              }}
            >
              {t("building.filtering.clear")}
            </Button>
            <Button
              variant="contained"
              onClick={handleFilter}
              disableRipple
              sx={{
                backgroundColor: "#E31E24",
                color: "#fff",
                borderRadius: 20,
                paddingX: 4,
                textTransform: "none",
                fontWeight: 500,
                "&:hover": { backgroundColor: "#c9191f" },
              }}
            >
              {t("building.filtering.search")}
            </Button>
          </div>
        </div>
      </div>

      {/* Listing */}
      <div className="mt-10">
        <p className="text-center text-sm text-gray-500 mb-6">
          {t("building.filtering.apartmentsCount", { count })}
        </p>

        {count === 0 ? (
          <p className="text-center text-gray-400 py-20">
            {t("building.filtering.notFound")}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {apartments.map((apt) => (
                <ApartmentCard key={apt.id} apt={apt} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-10">
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, p) => setPage(p)}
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
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Apartment card ─────────────────────────────────────────────────────── */

function ApartmentCard({ apt }: { apt: ApartmentInterface }) {
  const { t } = useTranslation();
  const formatNum = (n: number) => n.toLocaleString("ru-RU");
  const images = apt.photo?.file ? [apt.photo.file] : ["/general-block.png"];
  const roomLabel = t(`building.filtering.rooms.${apt.room}`, {
    defaultValue: String(apt.room),
  });
  const blockLabel = t(`building.filtering.blocks.${apt.block}`, {
    defaultValue: apt.block,
  });

  return (
    <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col bg-[#EEEFF2]">
      {/* Image slider */}
      <div className="w-full h-50  [&_.swiper]:h-full [&_.swiper-pagination-bullet]:bg-white [&_.swiper-pagination-bullet-active]:opacity-100 [&_.swiper-pagination-bullet]:opacity-40 [&_.swiper-pagination]:bottom-2">
        <Swiper
          modules={[SwiperPagination]}
          pagination={{ clickable: true }}
          loop={images.length > 1}
          className="h-full"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-full">
                <img
                  src={src}
                  alt={t("building.filtering.planAlt", { index: i + 1 })}
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Details */}
      <div className="px-4 pt-3 pb-2 space-y-1 text-sm flex-1 bg-[#EEEFF2]">
        <Row label={t("building.filtering.card.room")} value={roomLabel} />
        <Row
          label={t("building.filtering.card.area")}
          value={String(apt.area)}
        />
        <Row
          label={t("building.filtering.card.floor")}
          value={`${apt.floor} ${t("building.filtering.card.floorSuffix")}`}
        />
        <Row
          label={t("building.filtering.card.entrance")}
          value={String(apt.entrance)}
        />
        <Row label={t("building.filtering.card.block")} value={blockLabel} />
        {/* <div className="flex gap-1 pt-1">
          <span className="text-gray-500">{t("building.filtering.card.price")}</span>
          <span className="text-[#E31E24] font-medium">{formatNum(apt.price)}</span>
        </div> */}
      </div>

      {/* Actions */}
      <div className="px-4 pb-4 pt-2 flex items-center gap-2">
        <Button
          variant="contained"
          disableRipple
          sx={{
            backgroundColor: "#1a1a1a",
            color: "#fff",
            borderRadius: 20,
            paddingX: 3,
            paddingY: 0.8,
            fontSize: 13,
            textTransform: "none",
            fontWeight: 500,
            boxShadow: "none",
            "&:hover": { backgroundColor: "#333", boxShadow: "none" },
          }}
        >
          {t("building.filtering.details")}
        </Button>
        <button
          className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#E31E24] hover:text-[#E31E24] transition-colors"
          aria-label={t("building.filtering.view360")}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-1">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-800">{value}</span>
    </div>
  );
}
