"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import BellIcon from "./icons/BellIcon";
import {
  deleteAllNotifications,
  deleteNotification,
  getNotifications,
  getUnreadNotificationsCount,
  markAllNotificationsRead,
  markNotificationRead,
  type Notification
} from "@/services/notification.service";

const PAGE_SIZE = 10;
const UNREAD_POLL_MS = 60_000;

export default function NotificationsDropdown() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Notification[]>([]);
  const [total, setTotal] = useState(0);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const refreshUnread = useCallback(() => {
    getUnreadNotificationsCount()
      .then((res) => setUnread(res.count))
      .catch(() => {
        /* badge is best-effort */
      });
  }, []);

  const loadPage = useCallback(async (offset: number) => {
    setLoading(true);
    setError(false);
    try {
      const res = await getNotifications({ limit: PAGE_SIZE, offset });
      setItems((prev) => (offset === 0 ? res.results : [...prev, ...res.results]));
      setTotal(res.count);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUnread();
    const id = setInterval(refreshUnread, UNREAD_POLL_MS);
    return () => clearInterval(id);
  }, [refreshUnread]);

  useEffect(() => {
    if (!open) return;
    loadPage(0);
    refreshUnread();
  }, [open, loadPage, refreshUnread]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleItemClick = (item: Notification) => {
    setExpanded((prev) => (prev === item.id ? null : item.id));
    if (item.is_read) return;

    setItems((prev) => prev.map((n) => (n.id === item.id ? { ...n, is_read: true } : n)));
    setUnread((c) => Math.max(0, c - 1));
    markNotificationRead(item.id).catch(refreshUnread);
  };

  const handleDelete = async (item: Notification) => {
    try {
      await deleteNotification(item.id);
      setItems((prev) => prev.filter((n) => n.id !== item.id));
      setTotal((c) => Math.max(0, c - 1));
      if (!item.is_read) setUnread((c) => Math.max(0, c - 1));
    } catch {
      setError(true);
    }
  };

  const handleReadAll = async () => {
    try {
      await markAllNotificationsRead();
      setItems((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnread(0);
    } catch {
      setError(true);
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm(t("notifications.deleteAllConfirm"))) return;
    try {
      await deleteAllNotifications();
      setItems([]);
      setTotal(0);
      setUnread(0);
    } catch {
      setError(true);
    }
  };

  const formatCreated = (date: string) =>
    new Date(date).toLocaleString(i18n.language, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex items-center cursor-pointer"
        aria-label={t("notifications.title")}
      >
        <BellIcon />
        {unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-4.5 h-4.5 px-1 rounded-full bg-(--color-red) text-white text-[10px] leading-4.5 text-center">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed left-4 right-4 top-16 md:absolute md:left-auto md:right-0 md:top-full md:mt-3 md:w-96 bg-white rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-gray-100">
            <span className="font-medium text-(--color-black)">{t("notifications.title")}</span>
            {items.length > 0 && (
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={handleReadAll}
                  disabled={unread === 0}
                  className="text-gray-600 hover:text-(--color-black) disabled:opacity-40 cursor-pointer disabled:cursor-default"
                >
                  {t("notifications.markAllRead")}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteAll}
                  className="text-(--color-red) hover:opacity-80 cursor-pointer"
                >
                  {t("notifications.deleteAll")}
                </button>
              </div>
            )}
          </div>

          <div className="max-h-[60vh] md:max-h-105 overflow-y-auto">
            {error && <p className="px-4 py-3 text-sm text-red-600">{t("notifications.error")}</p>}

            {!loading && !error && items.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-gray-500">{t("notifications.empty")}</p>
            )}

            <ul>
              {items.map((item) => (
                <li
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`group relative flex gap-3 px-4 py-3 border-b border-gray-50 last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                    item.is_read ? "" : "bg-(--color-gray)/40"
                  }`}
                >
                  <span
                    className={`mt-1.5 shrink-0 w-2 h-2 rounded-full ${
                      item.is_read ? "bg-transparent" : "bg-(--color-red)"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm text-(--color-black) ${item.is_read ? "" : "font-medium"}`}>
                        {item.title}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item);
                        }}
                        className="shrink-0 text-gray-400 hover:text-(--color-red) text-lg leading-none cursor-pointer"
                        aria-label={t("notifications.delete")}
                      >
                        ×
                      </button>
                    </div>
                    {item.body && (
                      <p
                        className={`mt-1 text-xs text-gray-600 whitespace-pre-line ${
                          expanded === item.id ? "" : "line-clamp-2"
                        }`}
                      >
                        {item.body}
                      </p>
                    )}
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] text-gray-400">
                      {item.kind === "PAYMENT_REMINDER" && (
                        <span className="px-1.5 py-0.5 rounded bg-(--color-red)/10 text-(--color-red)">
                          {t("notifications.kind.PAYMENT_REMINDER")}
                        </span>
                      )}
                      <span>{formatCreated(item.created)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {loading && <p className="px-4 py-3 text-center text-sm text-gray-500">{t("notifications.loading")}</p>}

            {!loading && items.length < total && (
              <button
                type="button"
                onClick={() => loadPage(items.length)}
                className="w-full px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                {t("notifications.loadMore")}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
