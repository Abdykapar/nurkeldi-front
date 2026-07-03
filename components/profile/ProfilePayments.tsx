import React from "react";

type Payment = {
  id: number;
  date: string;
  amount: number;
  paid: boolean;
};

const payments: Payment[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  date: "Пер. Взн",
  amount: 45000,
  paid: i <= 8,
}));

export default function ProfilePayments() {
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-y-auto max-h-[640px]">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 bg-white z-10">
            <tr className="border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-gray-700">#</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-700">Дата</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-700">Сумма</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-700">Статус</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr
                key={p.id}
                className={p.paid ? "bg-[#4CAF50] text-white" : "bg-white text-gray-700 border-b border-gray-100"}
              >
                <td className="px-4 py-2.5">{p.id}</td>
                <td className="px-4 py-2.5">{p.date}</td>
                <td className="px-4 py-2.5">{p.amount.toLocaleString()}</td>
                <td className="px-4 py-2.5">{p.paid ? "Оплачен" : "Не опл"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
