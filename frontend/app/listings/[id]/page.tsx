import Link from "next/link";
import { notFound } from "next/navigation";
import { API_URL } from "@/lib/constants";
import { categoryLabel, formatRubles } from "@/lib/format";
import type { Listing } from "@/types/listing";

async function loadListing(id: string): Promise<Listing | null> {
  try {
    const res = await fetch(`${API_URL}/listings/${id}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await loadListing(id);
  if (!listing) notFound();

  return (
    <article className="mx-auto max-w-2xl">
      <Link
        href="/"
        className="mb-6 inline-block text-sm text-emerald-600 hover:underline"
      >
        ← Каталог
      </Link>
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          {listing.level}
        </span>
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
          {categoryLabel(listing.category)}
        </span>
      </div>
      <h1 className="mb-2 text-3xl font-bold">{listing.title}</h1>
      <p className="mb-4 text-zinc-500">
        Продавец:{" "}
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          @{listing.seller.username}
        </span>
      </p>
      <p className="mb-6 text-3xl font-bold text-emerald-700 dark:text-emerald-400">
        {formatRubles(listing.price)} ₽
      </p>
      <div className="mb-8 whitespace-pre-wrap rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        {listing.description}
      </div>
      {listing.previewUrl && (
        <a
          href={listing.previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-block text-emerald-600 hover:underline"
        >
          Посмотреть демо →
        </a>
      )}
      <button
        type="button"
        disabled
        className="w-full cursor-not-allowed rounded-xl bg-zinc-200 py-3 font-medium text-zinc-500 dark:bg-zinc-800"
        title="Модуль сделок — следующий шаг"
      >
        Купить (скоро)
      </button>
    </article>
  );
}
