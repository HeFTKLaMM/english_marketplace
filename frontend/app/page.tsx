import { Suspense } from "react";
import CatalogFilters from "@/components/CatalogFilters";
import ListingCard from "@/components/ListingCard";
import { API_URL } from "@/lib/constants";
import type { Listing } from "@/types/listing";

type SearchParams = Promise<{
  level?: string;
  category?: string;
  minPriceRubles?: string;
  maxPriceRubles?: string;
}>;

async function loadCatalog(
  searchParams: Awaited<SearchParams>,
): Promise<Listing[]> {
  const params = new URLSearchParams();
  if (searchParams.level) params.set("level", searchParams.level);
  if (searchParams.category) params.set("category", searchParams.category);
  if (searchParams.minPriceRubles)
    params.set("minPriceRubles", searchParams.minPriceRubles);
  if (searchParams.maxPriceRubles)
    params.set("maxPriceRubles", searchParams.maxPriceRubles);

  const query = params.toString();
  const url = `${API_URL}/listings${query ? `?${query}` : ""}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const filters = await searchParams;
  const listings = await loadCatalog(filters);

  return (
    <div>
      <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">
            Каталог уроков
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {listings.length === 0
              ? "Пока нет опубликованных объявлений — создайте первое!"
              : `Найдено: ${listings.length}`}
          </p>
        </div>
      </section>

      <Suspense fallback={<p className="text-zinc-400">Загрузка фильтров...</p>}>
        <CatalogFilters />
      </Suspense>

      {listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center text-zinc-500 dark:border-zinc-700">
          Нет объявлений по выбранным фильтрам.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
