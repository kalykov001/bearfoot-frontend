import axios from "axios";
import { create } from "zustand";
import { API } from "../constants/api";

interface IProduct {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

interface IStore {
  data: IProduct[];
  detail: IProduct | null;
  isLoading: boolean;

  useGetProducts: () => Promise<void>;
  postProduct: (newProduct: FormData) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  useGetOneProduct: (id: number) => Promise<void>;
  useUpdateProduct: (
    id: number,
    updated: Omit<IProduct, "id">,
  ) => Promise<void>;
}

export const useCrudTodo = create<IStore>((set) => ({
  data: [],
  detail: null,
  isLoading: false,

  useGetProducts: async () => {
    try {
      set({ isLoading: true });
      const response = await axios.get(API);
      set({ data: response.data.data });
    } catch (error) {
      console.log(error);
    } finally {
      set({ isLoading: false });
    }
  },

  postProduct: async (newProduct) => {
    try {
      const { data } = await axios.post(API, newProduct);
      set((state) => ({
        data: [...state.data, data.data],
      }));
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  },

deleteProduct: async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      set((state) => ({
        data: state.data.filter((item) => item.id !== id),
      }));
    } catch (error) {
      console.log(error);
    }
  },
  useGetOneProduct: async (id) => {
    try {
      const { data } = await axios.get(`${API}/${id}`);
      set({ detail:data.data });
    } catch (error) {
      console.log(error);
    }
  },
  useUpdateProduct: async (id, updated) => {
    try {
      const { data } = await axios.put(`${API}/${id}`, updated);
      set((state) => ({
        data: state.data.map((item) => (item.id === id ? data : item)),
      }));
    } catch (error) {
      console.log(error);
    }
  },
}));
