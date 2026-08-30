// Client-side integration for the "profile chat" (support chat) feature.
// Shapes verified against the live OpenAPI schema at /api/v1/schema/.
import { apiFetch } from "./http";
import { RequestResponse } from "./apartment.service";
import { ObjectToQueryString } from "@/utils/helpers";

export interface ChatFile {
  id: string;
  file: string | null;
  file_name: string;
  file_type: string;
}

// Backend has already resolved what name/avatar this viewer is allowed to
// see (real agent identity, or the company brand with id: null) - render
// `name` as-is, no client-side branching.
export interface ChatUser {
  id: string | null;
  name: string;
  profile_picture: ChatFile | null;
}

export interface Conversation {
  id: string;
  kind: "direct" | "group" | "support";
  status: "open" | "closed";
  subject: string;
  peer: ChatUser | null;
  unread_count: number;
  created: string;
  last_activity_at: string;
}

export interface Message {
  id: string;
  body: string;
  created: string;
  edited_at: string | null;
  is_edited: boolean;
  is_read: boolean;
  kind: "file" | "system" | "text";
  reply_to_id: string | null;
  files: ChatFile[];
  sender: ChatUser;
}

// Called with no arguments by a client (gets their own conversation with the
// company); an agent passes clientId to open/get that client's conversation
// instead, so the company can write first without waiting for the client.
export async function openSupportConversation(clientId?: string): Promise<Conversation> {
  return apiFetch<Conversation>("chat/support/conversation/", {
    method: "POST",
    body: JSON.stringify(clientId ? { client_id: clientId } : {})
  });
}

export async function getConversationMessages(
  conversationId: string,
  params?: { limit?: number; offset?: number }
): Promise<RequestResponse<Message>> {
  return apiFetch(
    `chat/conversations/${conversationId}/messages/${params ? ObjectToQueryString(params) : ""}`
  );
}

export async function sendConversationMessage(conversationId: string, body: string): Promise<Message> {
  return apiFetch(`chat/conversations/${conversationId}/messages/create/`, {
    method: "POST",
    body: JSON.stringify({ body })
  });
}

export async function markConversationRead(conversationId: string): Promise<{ read_at: string }> {
  return apiFetch(`chat/conversations/${conversationId}/read/`, { method: "POST" });
}

// The API host is cross-origin from this frontend, so the httpOnly
// `auth_token` cookie (SameSite) won't ride along on the WS handshake -
// use the documented `?token=` fallback instead.
export function getChatSocketUrl(token: string | null): string {
  const httpUrl = process.env.NEXT_PUBLIC_API_URL ?? "";
  const wsBase = httpUrl.replace(/^https/, "wss").replace(/^http/, "ws");
  return `${wsBase}/ws/chat/${token ? `?token=${encodeURIComponent(token)}` : ""}`;
}

// message.created / conversation.updated payloads mirror Message minus
// is_read, plus these three ids to route the event client-side.
export type ChatSocketMessage = Omit<Message, "is_read"> & {
  conversation_id: string;
  conversation_kind: Conversation["kind"];
  conversation_client_id: string | null;
};

export type ChatSocketEvent =
  | { type: "conversation.subscribed"; conversation_id: string }
  | ({ type: "message.created" } & ChatSocketMessage)
  | ({ type: "conversation.updated" } & ChatSocketMessage)
  | { type: "conversation.read"; conversation_id: string; reader_id: string; read_at: string }
  | { type: "typing"; conversation_id: string; user_id: string; user_name: string }
  | { type: "error"; detail: string };
