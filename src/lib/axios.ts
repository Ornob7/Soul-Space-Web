import Axios, { AxiosError, AxiosResponse } from "axios";

const axios = Axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_BASE_URL,
    Authorization: `Bearer `,
  },
  withCredentials: true,
});

axios.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any, any>) => {
    return Promise.reject(error?.response) as Promise<
      AxiosResponse<AxiosError>
    >;
  }
);

export default axios;
