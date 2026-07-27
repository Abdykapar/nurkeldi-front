// app/services/http.ts
import { NOT_NEEDED_TOKEN_LINKS } from "@/utils/constants";
import { ApiError } from "./errors";
import { store } from "@/store";
import { clearAuth } from "@/store/authSlice";

export const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/`;

type Init = RequestInit & {
  auth?: { token?: string } | false;
};

export async function apiFetch<T>(path: string, init: Init = {}): Promise<T> {
  let token = "";

  // auth handling
  if (init.auth !== false) {
    if (init.auth?.token) {
      token = init.auth.token;
    } else {
      if (typeof window === "undefined") {
        try {
          const { cookies } = await import("next/headers");
          const cookieStore = await cookies();
          token = cookieStore.get("auth_token")?.value ?? "";
        } catch {
          token = "";
        }
      } else {
        // Client side - read from the redux auth store
        token = store.getState().auth.token ?? "";
      }
    }
  }
  const url = path.startsWith("http") ? path : `${API_URL}${path}`;

  const headers = new Headers(init.headers);
  const isFormData = init.body instanceof FormData;
  if (!headers.has("Content-Type") && !isFormData) headers.set("Content-Type", "application/json");

  const pathname = typeof window !== "undefined" ? window.location.pathname : "";
  const shouldAttachAuth = token && !NOT_NEEDED_TOKEN_LINKS.includes(pathname);

  if (shouldAttachAuth) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(url, {
    ...init,
    headers,
    credentials: "include"
  });

  if (!res.ok) {
    let detail: unknown;
    try {
      detail = await res.json();
    } catch {
      /* ignore */
    }

    if (res.status === 401 && typeof window !== "undefined") {
      console.log("Unauthorized access detected in apiFetch", res, detail);
      // localStorage.removeItem("auth");
      // localStorage.removeItem("user");
      // store.dispatch(clearAuth());
      // window.location.replace("/");
      // Navigation is async - stop here instead of falling through to res.json() below,
      // which would throw on the already-consumed body.
      return new Promise<T>(() => {});
    }

    throw new ApiError(res.status, res.statusText, detail);
  }

  // empty body?
  if (res.status === 204) return undefined as unknown as T;

  const text = await res.text();
  if (!text) return undefined as unknown as T;

  return JSON.parse(text) as T;
}
