"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import type { ClientWithUser } from "@/services/user.service";

export default function ProfileInfo({ data }: { data: ClientWithUser | null }) {
  const { t } = useTranslation();
  const totalPaid =
    data?.payment_schedules?.reduce(
      (acc, schedule) => acc + Number(schedule.amount_expense ?? 0),
      0,
    ) ?? 0;
  const progress = Number(
    Math.min((totalPaid / (data?.total_amount ?? 1)) * 100, 100).toFixed(2),
  );

  const now = new Date();
  const toMonthKey = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  const findScheduleAmount = (monthKey: string) =>
    data?.payment_schedules?.find(
      (schedule) => schedule.payment_date?.slice(0, 7) === monthKey,
    )?.amount_income;
  const monthlyPayment =
    findScheduleAmount(toMonthKey(now)) ||
    data?.monthly_payment ||
    findScheduleAmount(
      toMonthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
    );

  const fields = [
    { label: t("profile.info.fullName"), value: data?.full_name },
    { label: t("profile.info.area"), value: data?.square_meters },
    { label: t("profile.info.complex"), value: data?.data_source?.name },
    {
      label: t("profile.info.monthlyPayment"),
      value: monthlyPayment?.toLocaleString(),
    },
    {
      label: t("profile.info.cost"),
      value: data?.total_amount?.toLocaleString(),
    },
    { label: t("profile.info.completion"), value: data?.completion_date },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Progress bar */}
      <div className="flex items-center gap-3 text-sm text-gray-600 mb-1">
        <span>
          {data?.paid?.toLocaleString()} {progress}%
        </span>
        <div className="flex-1 relative h-2 bg-gray-200 rounded-full">
          <div
            className="absolute top-0 left-0 h-2 rounded-full bg-[#4CAF50]"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#4CAF50] border-2 border-white shadow"
            style={{ left: `calc(${progress}% - 8px)` }}
          />
        </div>
        <span>{data?.totalCost?.toLocaleString()} 100%</span>
      </div>

      {/* Info card */}
      <div className="border border-gray-200 rounded-xl p-5 shadow-sm">
        <h3 className="text-[#E8383E] font-semibold text-base mb-4">
          {t("profile.info.heading")}
        </h3>

        <div className="grid grid-cols-2 gap-y-3 text-sm">
          {fields.map((f) => (
            <React.Fragment key={f.label}>
              <span className="text-gray-500">{f.label}</span>
              <span className="font-medium text-gray-900">{f.value}</span>
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center justify-between mt-5">
          <div className="text-sm text-gray-600">
            {t("profile.info.paymentCode")}{" "}
            <span className="font-semibold text-gray-900">
              {data?.paymentCode}
            </span>
          </div>
          {/* <button className="flex items-center gap-2 bg-[#4CAF50] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#43a047] transition-colors">
            {t("profile.info.payButton")}
            <span className="bg-white text-[#E8383E] font-bold text-xs px-1.5 py-0.5 rounded">К!</span>
          </button> */}
        </div>
      </div>
    </div>
  );
}
