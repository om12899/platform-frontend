import Axios, { type AxiosRequestConfig } from "axios";

import { userStore } from "@/store/user";

export const AXIOS_INSTANCE = Axios.create({
  baseURL: "http://localhost:8080/",
});

export const customInstance = <T>(config: AxiosRequestConfig): Promise<T> => {
  const promise = AXIOS_INSTANCE({
    ...config,
  }).then(({ data }) => data);

  return promise;
};

AXIOS_INSTANCE.interceptors.request.use((config) => {
  const token = userStore.getState().token;

  if (config.headers) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default customInstance;
