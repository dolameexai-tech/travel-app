import { create } from "zustand";
import type { SearchFilters } from "@/types/hotel";

interface BookingStore {
  filters: SearchFilters;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  city: "",
  checkIn: null,
  checkOut: null,
  classType: "economy",
  adults: 1,
  children: 0,
  infants: 0,
  priceRange: [0, 10000],
  rating: 0,
  accommodationType: "",
};

export const useBookingStore = create<BookingStore>((set) => ({
  filters: defaultFilters,
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () => set({ filters: defaultFilters }),
}));
