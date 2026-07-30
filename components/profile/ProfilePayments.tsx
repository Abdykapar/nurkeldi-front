"use client";

import { useTranslation } from "react-i18next";
import { formatDate, paymentAmount } from "@/utils/helpers";
import type { PaymentSchedule } from "@/services/user.service";

export default function ProfilePayments({ paymentSchedule }: { paymentSchedule?: PaymentSchedule[] }) {
  const { t } = useTranslation();
  const checkPaymentStatus = ({ status, payment_date }: PaymentSchedule) => {
    const currentDate = new Date();
    const paymentDate = new Date(payment_date);
    if (status === "paid") return "green";
    if (status === "overpay") return "blue";
    if (currentDate > paymentDate) return "red";
    return "";
  };
  return (
    <div className="rounded-xl shadow-sm overflow-hidden payment-schedule-table">
      <div className="bg-[#EEEFF2] px-2 py-2 max-h-225 overflow-y-auto">
        <table className="w-full border-separate border-spacing-y-1">
          <thead className="sticky top-0">
            <tr className="bg-black text-white text-sm font-medium">
              <th className="px-4 py-3 text-left font-medium rounded-l-lg">#</th>
              <th className="px-4 py-3 text-left font-medium">{t("profile.payments.date")}</th>
              <th className="px-4 py-3 text-left font-medium">{t("profile.payments.amount")}</th>
              <th className="px-4 py-3 text-left font-medium">{t("profile.payments.paidAmount")}</th>
              <th className="px-4 py-3 text-left font-medium rounded-r-lg">{t("profile.payments.status")}</th>
            </tr>
          </thead>
          <tbody>
            {paymentSchedule && paymentSchedule.length > 0 ? (
              paymentSchedule.map((item, index) => (
                <tr key={index} className={checkPaymentStatus(item)}>
                  <td className="px-4 py-2.5 rounded-l-lg">{index + 1}</td>
                  <td className="px-4 py-2.5">{formatDate(item.payment_date)}</td>
                  <td className="px-4 py-2.5">{paymentAmount(item.amount_income)}</td>
                  <td className="px-4 py-2.5">{paymentAmount(item.amount_expense)}</td>
                  <td className="px-4 py-2.5 rounded-r-lg">
                    {["overpay", "paid"].includes(item.status)
                      ? t("profile.payments.paid")
                      : t("profile.payments.unpaid")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  {t("profile.payments.noData")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
