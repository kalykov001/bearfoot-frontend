import { create } from "zustand";
import { persist } from "zustand/middleware";
interface ICartItem {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  count: number;
}

export const useCart = create(
  persist(
    (set) => ({
      cart: [],

      addToCart: (item: ICartItem) =>
        set((state: any) => ({
          cart: [...state.cart, { ...item, count: 1 }],
        })),

      deleteFromCart: (id: number) =>
        set((state: any) => ({
          cart: state.cart.filter((item: ICartItem) => item.id !== id),
        })),

      increment: (id: number) =>
        set((state: any) => ({
          cart: state.cart.map((item: ICartItem) =>
            item.id === id ? { ...item, count: item.count + 1 } : item,
          ),
        })),

      decrement: (id: number) =>
        set((state: any) => ({
          cart: state.cart.map((item: ICartItem) =>
            item.id === id
              ? { ...item, count: item.count > 1 ? item.count - 1 : item.count }
              : item,
          ),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-bearfoot",
    },
  ),
);
