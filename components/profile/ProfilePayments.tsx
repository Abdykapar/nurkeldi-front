/* eslint-disable @typescript-eslint/no-explicit-any */
import { formatDate, paymentAmount } from "@/utils/helpers";

export default function ProfilePayments({ paymentSchedule }: any) {
  const checkPaymentStatus = (data: any) => {
    const { status, payment_date } = data;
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
              <th className="px-4 py-3 text-left font-medium">Дата</th>
              <th className="px-4 py-3 text-left font-medium">Сумма</th>
              <th className="px-4 py-3 text-left font-medium">Оплачено</th>
              <th className="px-4 py-3 text-left font-medium rounded-r-lg">Статус</th>
            </tr>
          </thead>
          <tbody>
            {paymentSchedule && paymentSchedule.length > 0 ? (
              paymentSchedule.map((item: any, index: number) => (
                <tr key={index} className={checkPaymentStatus(item)}>
                  <td className="px-4 py-2.5 rounded-l-lg">{index + 1}</td>
                  <td className="px-4 py-2.5">{formatDate(item.payment_date)}</td>
                  <td className="px-4 py-2.5">{paymentAmount(item.amount_income)}</td>
                  <td className="px-4 py-2.5">{paymentAmount(item.amount_expense)}</td>
                  <td className="px-4 py-2.5 rounded-r-lg">
                    {["overpay", "paid"].includes(item.status) ? "Оплачен" : "Не оплачен"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  Нет данных
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
