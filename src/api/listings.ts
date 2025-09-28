import { api } from "./client";
import { Listing, Paginated, Category, ListingDetail } from "../types";

export type ListingsQuery = {
  search?: string;
  category?: string;
  lat?: number;
  lng?: number;
  radius?: number;
  page?: number;
  pageSize?: number;
  sort?: any;
};

export async function fetchListings(
  params: ListingsQuery
): Promise<Paginated<Listing>> {
  const { data } = await api.get("/without-auth/frontend/listings", { params });

  return data.data;
}

export async function fetchListingDetailsBySlug(
  slug: string
): Promise<ListingDetail> {
  const { data } = await api.get(`/frontend/listing-details/${slug}`);
  // your payload shape: { status, info, data }
  return data?.data as ListingDetail;
}

export async function fetchListing(id: string): Promise<Listing> {
  const { data } = await api.get(`/listings/${id}`);
  return data;
}

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await api.get("/categories");

  return data.data;
}

export async function submitReview(
  listingId: number,
  rating: number,
  review: string
) {
  console.log(listingId, rating, review);
  const data = await api.post("/listing-details/add-review", {
    listing_id: listingId,
    rating,
    review,
  });

  return data?.data;
}

export async function fetchListingsByCategory(
  catId: number | string,
  params?: ListingsQuery
): Promise<Paginated<Listing>> {
  const { data } = await api.get(`/without-auth/frontend/listings/${catId}`, { params });
  
  return data.data as Paginated<Listing>;
}