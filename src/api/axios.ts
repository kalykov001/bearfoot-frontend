import axios from "axios";

export const api = axios.create({
  baseURL: "hhtp://localhost:5000",
  withCredentials: true,
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("fs-14");

  if (token) {
    config.headers.Authorization = `bearer ${token}`;
  }

  return config;
});
api.interceptors.response.use(
  (res) => res,
  async (error) => {

    const originalRequest = error.config;

    if (error.response.status == 401 && !originalRequest._retry) {

      originalRequest._retry = true;

      const res = await axios.post(
        "http://localhost:5000/auth/refresh",
        {},
        { withCredentials: true }
      );

      const newAccessToken = res.data;

      localStorage.setItem("fs-14" , newAccessToken);

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);
    }

    return Promise.reject(error);
  }
);
