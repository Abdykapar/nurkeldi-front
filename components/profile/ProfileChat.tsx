"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/store/hooks";
import {
  ChatSocketEvent,
  Conversation,
  Message,
  getChatSocketUrl,
  getConversationMessages,
  markConversationRead,
  openSupportConversation,
  sendConversationMessage,
} from "@/services/chat";
import { ApiError } from "@/services/errors";

export default function ProfileChat() {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.auth.user);
  const token = useAppSelector((state) => state.auth.token);

  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionLost, setConnectionLost] = useState(false);
  const [socketGaveUp, setSocketGaveUp] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [socketRetryKey, setSocketRetryKey] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadConversation = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const conv = await openSupportConversation();
      setConversation(conv);
      const page = await getConversationMessages(conv.id);
      // API returns newest-first; render chronologically.
      const sorted = [...page.results].sort(
        (a, b) => new Date(a.created).getTime() - new Date(b.created).getTime(),
      );
      setMessages(sorted);
      if (sorted.length > 0) markConversationRead(conv.id).catch(() => {});
    } catch (err) {
      setError(
        err instanceof ApiError ? err.statusText : t("profile.chat.error"),
      );
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadConversation();
  }, [loadConversation, reloadKey]);

  useEffect(() => {
    if (!conversation?.id || !token) return;

    let stopped = false;
    let attempts = 0;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let socket: WebSocket | null = null;

    const connect = () => {
      let opened = false;
      socket = new WebSocket(getChatSocketUrl(token));

      socket.onopen = () => {
        opened = true;
        attempts = 0;
        setConnectionLost(false);
        setSocketGaveUp(false);
        setError(null);
        socket?.send(
          JSON.stringify({
            type: "conversation.subscribe",
            conversation_id: conversation.id,
          }),
        );
      };

      socket.onmessage = (event) => {
        let data: ChatSocketEvent;
        try {
          data = JSON.parse(event.data);
        } catch {
          return;
        }

        if (
          data.type === "message.created" &&
          data.conversation_id === conversation.id
        ) {
          const message: Message = { ...data, is_read: false };
          setMessages((prev) =>
            prev.some((m) => m.id === message.id) ? prev : [...prev, message],
          );
          if (message.sender.id !== user?.id) {
            markConversationRead(conversation.id).catch(() => {});
          }
        }

        if (
          data.type === "conversation.read" &&
          data.conversation_id === conversation.id
        ) {
          const readAt = new Date(data.read_at).getTime();
          setMessages((prev) =>
            prev.map((m) =>
              m.sender.id === user?.id &&
              new Date(m.created).getTime() <= readAt
                ? { ...m, is_read: true }
                : m,
            ),
          );
        }

        if (data.type === "error") {
          setError(data.detail || t("profile.chat.error"));
        }
      };

      // A handshake that never reaches `open` (e.g. rejected at the edge
      // before the app-level 4401/4403 close codes apply) still fires
      // `close`, usually with code 1006 - don't let that retry forever
      // without ever telling the user.
      socket.onerror = () => {
        if (!opened) attempts = Math.max(attempts, 4);
      };

      socket.onclose = (event) => {
        if (stopped || event.code === 4401 || event.code === 4403) return;
        if (attempts >= 5) {
          setConnectionLost(false);
          setSocketGaveUp(true);
          setError((prev) => prev ?? t("profile.chat.error"));
          return;
        }
        attempts += 1;
        setConnectionLost(true);
        reconnectTimer = setTimeout(connect, 1000 * attempts);
      };
    };

    connect();

    return () => {
      stopped = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, [conversation?.id, token, user?.id, t, socketRetryKey]);

  function reconnectSocket() {
    setError(null);
    setSocketGaveUp(false);
    setSocketRetryKey((k) => k + 1);
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || !conversation || sending) return;

    setSending(true);
    setInput("");
    try {
      const message = await sendConversationMessage(conversation.id, text);
      setMessages((prev) =>
        prev.some((m) => m.id === message.id) ? prev : [...prev, message],
      );
    } catch {
      setInput(text);
      setError(t("profile.chat.error"));
    } finally {
      setSending(false);
    }
  }

  function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Chat header */}
      <div className="bg-[#2c2c2c] text-white px-4 py-3 font-medium text-sm flex items-center justify-between">
        <span>
          {[user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
            t("profile.chat.headerName")}
        </span>
        {connectionLost && (
          <span className="text-xs text-amber-300">
            {t("profile.chat.connectionLost")}
          </span>
        )}
        {socketGaveUp && (
          <button
            onClick={reconnectSocket}
            className="text-xs text-amber-300 underline hover:text-amber-200"
          >
            {t("profile.chat.reconnect")}
          </button>
        )}
      </div>

      {!loading && error && conversation && (
        <p className="text-center text-xs text-red-600 bg-red-50 px-4 py-1.5 border-b border-red-100">
          {error}
        </p>
      )}

      {/* Messages */}
      <div className="flex flex-col gap-3 px-4 py-4 h-[400px] overflow-y-auto bg-[#EEEFF2]">
        {loading && (
          <p className="text-center text-sm text-gray-500 m-auto">
            {t("profile.chat.loading")}
          </p>
        )}

        {!loading && error && !conversation && (
          <div className="m-auto text-center">
            <p className="text-sm text-red-600 mb-2">{error}</p>
            <button
              onClick={() => setReloadKey((k) => k + 1)}
              className="text-sm text-blue-500 hover:text-blue-600 underline"
            >
              {t("profile.chat.retry")}
            </button>
          </div>
        )}

        {!loading && conversation && messages.length === 0 && (
          <p className="text-center text-sm text-gray-500 m-auto">
            {t("profile.chat.empty")}
          </p>
        )}

        {!loading &&
          messages.map((msg) => {
            const isOwn = !!user?.id && msg.sender.id === user.id;
            return isOwn ? (
              <div key={msg.id} className="flex items-end gap-2 justify-end">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-br-none px-3 py-2 max-w-[70%]">
                  <p className="font-semibold text-sm text-gray-900">
                    {t("profile.chat.you")}
                  </p>
                  <p className="text-sm text-gray-700 mt-0.5">{msg.body}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px] text-gray-400">
                      {formatTime(msg.created)}
                    </span>
                    <span
                      className={`text-xs ${msg.is_read ? "text-blue-500" : "text-gray-400"}`}
                    >
                      ✓✓
                    </span>
                  </div>
                </div>
                <Image
                  src={user?.profile_picture?.file || "/customer.png"}
                  alt={t("profile.chat.you")}
                  width={40}
                  height={40}
                  className="rounded-full object-cover flex-shrink-0 !h-[40px] w-[40px]"
                />
              </div>
            ) : (
              <div key={msg.id} className="flex items-end gap-2">
                <Image
                  src={msg.sender.profile_picture?.file || "/customer.png"}
                  alt={msg.sender.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover flex-shrink-0 !h-[40px] w-[40px]"
                />
                <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-bl-none px-3 py-2 max-w-[70%]">
                  <p className="font-semibold text-sm text-gray-900">
                    {msg.sender.name}
                  </p>
                  <p className="text-sm text-gray-700 mt-0.5">{msg.body}</p>
                  <div className="flex items-center justify-end mt-1">
                    <span className="text-[10px] text-gray-400">
                      {formatTime(msg.created)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-200 bg-white">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder={
            sending ? t("profile.chat.sending") : t("profile.chat.placeholder")
          }
          disabled={!conversation || sending}
          className="flex-1 text-sm text-gray-700 outline-none placeholder:text-gray-400 disabled:opacity-50"
        />
        <button
          onClick={sendMessage}
          disabled={!conversation || sending}
          className="text-blue-500 hover:text-blue-600 transition-colors disabled:opacity-50"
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
