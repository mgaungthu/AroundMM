import { create } from "zustand";
import { addFavorite, fetchFavorites } from "@/api/favorites";
import type { Listing } from "@/types";

interface FavoritesState {
  favorites: Listing[];
  loading: boolean;
  fetchAll: () => Promise<void>;
  toggleFavorite: (listing: Listing) => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  loading: false,

  fetchAll: async () => {
    set({ loading: true });
    try {
      const favorites = await fetchFavorites(); // ← fetch from backend
      set({ favorites, loading: false });
    } catch (error) {
      console.error("Failed to fetch favorites", error);
      set({ loading: false });
    }
  },

  toggleFavorite: async (listing: Listing) => {
    try {
      const exists = get().favorites.some((fav) => fav.id === listing.id);

      if (exists) {
        // TODO: implement removeFavorite API in backend
        // await removeFavorite(listing.id);
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav.id !== listing.id),
        }));
        // refetch from server
        await get().fetchAll();
      } else {
        await addFavorite(listing.id); // call backend
        // refetch from server
        await get().fetchAll();
      }
    } catch (error) {
      console.error("Failed to toggle favorite", error);
    }
  },
}));