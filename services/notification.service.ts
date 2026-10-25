// Current user's notifications. Shapes verified against the live OpenAPI
// schema at /api/v1/schema/ (Notifications tag).
import { apiFetch } from "./http";
import { RequestResponse } from "./apartment.service";
import { ObjectToQueryString } from "@/utils/helpers";

export type NotificationKind = "BROADCAST" | "PAYMENT_REMINDER";

export interface Notification {
  id: string;
  title: string;
  body: string;
  kind: NotificationKind;
  is_read: boolean;
  read_at: string | null;
  // For PAYMENT_REMINDER - the payment schedule row.
  object_id: string | null;
  created: string;
}

export interface NotificationListParams {
  is_read?: boolean;
  kind?: NotificationKind;
  limit?: number;
  offset?: number;
}

export async function getNotifications(params?: NotificationListParams): Promise<RequestResponse<Notification>> {
  return apiFetch(`notifications/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getUnreadNotificationsCount(): Promise<{ count: number }> {
  return apiFetch("notifications/unread-count/");
}

export async function markNotificationRead(id: string): Promise<Notification> {
  return apiFetch(`notifications/${id}/read/`, { method: "POST" });
}

export async function markAllNotificationsRead(): Promise<{ count: number }> {
  return apiFetch("notifications/read-all/", { method: "POST" });
}

export async function deleteNotification(id: string): Promise<void> {
  return apiFetch(`notifications/${id}/delete/`, { method: "DELETE" });
}

export async function deleteAllNotifications(): Promise<{ count: number }> {
  return apiFetch("notifications/delete-all/", { method: "DELETE" });
}
