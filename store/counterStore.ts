import { create } from "zustand";

export const useCounter = create((set) => ({
  todoList: [],
  favorites: [],
  addToFavorites: (newFavoriteItem) => set((state) => (state.favorites.push(newFavoriteItem))),
  increase: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
  decrease: () => set((state) => ({ count: state.count - 1 })),
}));
