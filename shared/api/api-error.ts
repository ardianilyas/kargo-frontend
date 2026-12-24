import { AxiosError } from "axios";

type ApiErrorResponse = {
  message?: string;
}

export function handleApiError(error: AxiosError<ApiErrorResponse>) {
  const status = error.response?.status;

  if (status !== 403 && status !== 404) return;

  if (typeof window === "undefined") return;

  if (window.location.pathname === "/error") return;

  const message = error.response?.data?.message ?? "An unexpected error occurred";

  const params = new URLSearchParams({
    status: String(status),
    message,
  });

  window.location.replace(`/error?${params.toString()}`)
}
