import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/axios";

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await api.get("/auth/profile");
      return res.data;
    },
  });
};