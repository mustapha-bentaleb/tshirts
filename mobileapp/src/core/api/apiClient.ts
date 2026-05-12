import axios, { type InternalAxiosRequestConfig } from 'axios';

import { resolveApiBaseUrl } from '@/core/config/urls';
import { authStorage } from '@/core/auth/authStorage';

export const apiClient = axios.create({
  baseURL: resolveApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const baseURL = config.baseURL ?? '';
  const url = config.url ?? '';

  const token = await authStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const isFormData =
    !!config.data &&
    typeof config.data === 'object' &&
    typeof (config.data as any).append === 'function' &&
    typeof (config.data as any).getParts === 'function';
  if (isFormData) {
    delete (config.headers as Record<string, string>)['Content-Type'];
  }

  try {
    const method = (config.method ?? 'get').toUpperCase();
    const fullUrl = `${baseURL}${url}`;
    const payload = config.data ?? null;
    console.log('[API request]', method, fullUrl, payload);
  } catch {
    // ignore
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    try {
      console.log('[API response]', response.status, response.config?.url, response.data);
    } catch {
      // ignore
    }
    return response;
  },
  (error) => {
    try {
      console.log('[API error]', {
        message: error?.message,
        url: error?.config?.url,
        baseURL: error?.config?.baseURL,
        method: error?.config?.method,
        status: error?.response?.status,
        data: error?.response?.data,
      });
    } catch {
      // ignore
    }
    return Promise.reject(error);
  }
);
