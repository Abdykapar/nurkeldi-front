"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

type Message = {
  id: number;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
  avatar?: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    sender: "Фамилия имя",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: false,
    avatar: "/customer.png",
  },
  {
    id: 2,
    sender: "Фамилия имя",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: false,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
  {
    id: 3,
    sender: "Вы",
    text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    time: "12:53",
    isOwn: true,
    avatar: "/customer.png",
  },
];

export default function ProfileChat() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "Вы",
        text,
        time: new Date().toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: true,
        avatar: "/customer.png",
      },
    ]);
    setInput("");
  }

  return (
    <div className="border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Chat header */}
      <div className="bg-[#2c2c2c] text-white px-4 py-3 font-medium text-sm">
        {t("profile.chat.headerName")}
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 px-4 py-4 h-[400px] overflow-y-auto bg-[#EEEFF2]">
        {messages.map((msg) =>
          msg.isOwn ? (
            <div key={msg.id} className="flex items-end gap-2 justify-end">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-br-none px-3 py-2 max-w-[70%]">
                <p className="font-semibold text-sm text-gray-900">
                  {msg.sender}
                </p>
                <p className="text-sm text-gray-700 mt-0.5">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] text-gray-400">{msg.time}</span>
                  <span className="text-blue-500 text-xs">✓✓</span>
                </div>
              </div>
              <Image
                src={msg.avatar || "/customer.png"}
                alt={msg.sender}
                width={40}
                height={"40"}
                className="rounded-full object-cover flex-shrink-0 !h-[40px] w-[40px]"
              />
            </div>
          ) : (
            <div key={msg.id} className="flex items-end gap-2">
              <Image
                src={msg.avatar || "/customer.png"}
                alt={msg.sender}
                width={40}
                height={"40"}
                className="rounded-full object-cover flex-shrink-0 !h-[40px] w-[40px]"
              />
              <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-bl-none px-3 py-2 max-w-[70%]">
                <p className="font-semibold text-sm text-gray-900">
                  {msg.sender}
                </p>
                <p className="text-sm text-gray-700 mt-0.5">{msg.text}</p>
                <div className="flex items-center justify-end mt-1">
                  <span className="text-[10px] text-gray-400">{msg.time}</span>
                </div>
              </div>
            </div>
          ),
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-200 bg-white">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder={t("profile.chat.placeholder")}
          className="flex-1 text-sm text-gray-700 outline-none placeholder:text-gray-400"
        />
        <button
          onClick={sendMessage}
          className="text-blue-500 hover:text-blue-600 transition-colors"
          aria-label={t("profile.chat.send")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
