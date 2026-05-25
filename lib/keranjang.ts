import { create } from "zustand";
import { barang } from "@/data/barang";

type Store = {
  waitingList: barang[];
  addItem: (item: barang) => void;
  removeItem: (id: number) => void;
};



export const useStore = create<Store>((set) => ({
  waitingList: [],
  addItem: (item) =>
    set((state) => ({
      waitingList: [...state.waitingList, item],
    })),

  removeItem: (id) =>
    set((state) => {
      // 1. Find first matching index
      const index = state.waitingList.findIndex(
        (item) => item.id === id
      );

      // 2. If not found, return current state (no changes)
      if (index === -1) return state;

      // 3. Remove only that one item
      return {
        waitingList: state.waitingList.filter(
          (_, i) => i !== index
        ),
      };
    }),

}));