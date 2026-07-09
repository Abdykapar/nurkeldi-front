import React from "react";

type Payment = {
  id: number;
  date: string;
  amount: number;
  paid: boolean;
};

const payments: Payment[] = Array.from({ length: 44 }, (_, i) => ({
  id: i,
  date: "Пер. Взн",
  amount: 45000,
  paid: i <= 8,
}));

export default function ProfilePayments() {
  return (
    <div className="rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-[#2c2c2c] text-white grid grid-cols-4 px-4 py-3 text-sm font-medium">
        <span>#</span>
        <span>Дата</span>
        <span>Сумма</span>
        <span>Статус</span>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-1 bg-[#EEEFF2] px-2 py-2 max-h-[900px] overflow-y-auto">
        {payments.map((p) => (
          <div
            key={p.id}
            className={`grid grid-cols-4 px-4 py-2.5 rounded-lg text-sm ${
              p.paid ? "bg-[#4CAF50] text-white" : "bg-white text-gray-700"
            }`}
          >
            <span>{p.id}</span>
            <span>{p.date}</span>
            <span>{p.amount.toLocaleString()}</span>
            <span>{p.paid ? "Оплачен" : "Не опл"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
