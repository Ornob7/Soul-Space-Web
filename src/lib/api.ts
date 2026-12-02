import axios from "./axios";

export const api = {
  get: <T>(url: string, params?: object) =>
    axios.get<T>(url, {
      ...params,
    }),
  post: <T>(url: string, data: any, params?: object) =>
    axios.post<T>(url, data, {
      ...params,
    }),
  patch: <T>(url: string, data: any, params?: object) =>
    axios.patch<T>(url, data, {
      ...params,
    }),
  put: <T>(url: string, data: any, params?: object) =>
    axios.put<T>(url, data, {
      ...params,
    }),
  delete: <T>(url: string, params?: object) =>
    axios.delete<T>(url, {
      ...params,
    }),
};
