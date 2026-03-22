import { useMutation } from "@tanstack/react-query";
import { api } from "../../api/axios";

export const useLogin = () => {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: async (data) => {
      const response = await api.post("auth/login", data);
      return response.data;
    },
    onSuccess: (res) => {
      localStorage.setItem("fs-14", res.data.accessToken);
    },
  });
};
