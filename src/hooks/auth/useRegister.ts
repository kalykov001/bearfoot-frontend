import { useMutation } from "@tanstack/react-query";
import { api } from "../../api/axios";

export const useRegister = () =>
  useMutation({
    mutationKey: ["register"],
    mutationFn: async (data) => {
      const response = await api.post(`auth/register`, data);
      return response.data;
    },
  });



