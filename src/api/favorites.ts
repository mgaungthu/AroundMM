import { api } from "./client";
import { Listing } from "@/types";

export async function addFavorite(listingId: number) {
  const { data } = await api.post("/wish-list/add", { listing_id: listingId });
  return data;
}

export async function fetchFavorites(): Promise<Listing[]> {
  const { data } = await api.get("/wish-list");
 
  return data.data.data; 
}