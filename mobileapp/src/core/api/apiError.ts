import type { AxiosError } from 'axios';

type BackendErrorPayload =
  | string
  | {
      message?: string;
      error?: string;
      [key: string]: unknown;
    };

export function getApiErrorMessage(error: unknown) {
  const fallback = 'Something went wrong. Please try again.';

  const axiosErr = error as AxiosError<BackendErrorPayload>;
  const status = axiosErr?.response?.status;
  const data = axiosErr?.response?.data;

  if (!axiosErr?.response) {
    const msg = (axiosErr as any)?.message;
    if (typeof msg === 'string' && msg.trim().length) return msg;
    return 'Network error. Check API base URL and backend status.';
  }

  if (!data) return status ? `Request failed (${status})` : fallback;

  if (typeof data === 'string') {
    const trimmed = data.trim();
    return trimmed.length ? trimmed : fallback;
  }

  const msg =
    (typeof data.message === 'string' && data.message.trim()) ||
    (typeof data.error === 'string' && data.error.trim());

  return msg || (status ? `Request failed (${status})` : fallback);
}
