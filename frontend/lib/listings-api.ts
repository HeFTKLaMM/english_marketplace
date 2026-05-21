import { apiFetch } from "./api";
import { getToken } from "./auth-storage";
import type { Listing } from "@/types/listing";

export type CatalogFilters = {
  level?: string;
  category?: string;
  minPriceRubles?: number;
  maxPriceRubles?: number;
};

function buildQuery(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.level) params.set("level", filters.level);
  if (filters.category) params.set("category", filters.category);
  if (filters.minPriceRubles)
    params.set("minPriceRubles", String(filters.minPriceRubles));
  if (filters.maxPriceRubles)
    params.set("maxPriceRubles", String(filters.maxPriceRubles));
  const q = params.toString();
  return q ? `?${q}` : "";
}

export async function fetchCatalog(
  filters: CatalogFilters = {},
): Promise<Listing[]> {
  return apiFetch<Listing[]>(`/listings${buildQuery(filters)}`);
}

export async function fetchListing(id: string): Promise<Listing> {
  return apiFetch<Listing>(`/listings/${id}`);
}

export async function fetchMyListings(): Promise<Listing[]> {
  const token = getToken();
  if (!token) return [];
  return apiFetch<Listing[]>("/listings/mine", { token });
}

export async function fetchMyListing(id: string): Promise<Listing> {
  const token = getToken();
  if (!token) throw new Error("Нужно войти в аккаунт");
  return apiFetch<Listing>(`/listings/mine/${id}`, { token });
}

export async function updateListing(
  id: string,
  body: {
    title: string;
    description: string;
    level: string;
    category: string;
    priceRubles: number;
    previewUrl?: string | null;
    coverUrl?: string | null;
  },
): Promise<Listing> {
  const token = getToken();
  if (!token) throw new Error("Нужно войти в аккаунт");
  return apiFetch<Listing>(`/listings/${id}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(body),
  });
}

export async function createListing(body: {
  title: string;
  description: string;
  level: string;
  category: string;
  priceRubles: number;
  previewUrl?: string;
  coverUrl?: string;
}): Promise<Listing> {
  const token = getToken();
  if (!token) throw new Error("Нужно войти в аккаунт");
  return apiFetch<Listing>("/listings", {
    method: "POST",
    token,
    body: JSON.stringify(body),
  });
}

export async function publishListing(id: string): Promise<Listing> {
  const token = getToken();
  if (!token) throw new Error("Нужно войти в аккаунт");
  return apiFetch<Listing>(`/listings/${id}/publish`, {
    method: "POST",
    token,
  });
}
