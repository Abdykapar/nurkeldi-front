"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import IconButton from "./buttons/IconButton";
import Minus from "./icons/Minus";
import Plus from "./icons/Plus";

function FAQCard({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="rounded-lg p-4 bg-[var(--color-gray)] transition-all duration-300">
      <div className="flex items-center justify-between">
        <h3 className="text-[var(--color-black)] text-[24px]">{question}</h3>
        <IconButton onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <Minus /> : <Plus />}
        </IconButton>
      </div>
      {isOpen && (
        <p className="text-[var(--color-black)] text-[16px] mt-2">{answer}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  const { t } = useTranslation();
  return (
    <div className="max-w-[1320px] mx-auto mt-[80px] md:mt-[172px] px-4 md:px-0">
      <h2 className="text-[var(--color-red)] text-[32px] font-medium text-center">
        {t("faq.title")}
      </h2>
      <div className="flex flex-col gap-4 mt-[42px]">
        <FAQCard question={t("faq.items.1.question")} answer={t("faq.items.1.answer")} />
        <FAQCard question={t("faq.items.2.question")} answer={t("faq.items.2.answer")} />
        <FAQCard question={t("faq.items.3.question")} answer={t("faq.items.3.answer")} />
      </div>
    </div>
  );
}
