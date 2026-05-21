import Link from "next/link";
import type { Listing } from "@/types/listing";
import { categoryLabel, formatRubles } from "@/lib/format";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700"
    >
      <div className="mb-2 flex flex-wrap gap-2">
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          {listing.level}
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          {categoryLabel(listing.category)}
        </span>
      </div>
      <h3 className="mb-1 text-lg font-semibold">{listing.title}</h3>
      <p className="mb-3 line-clamp-2 text-sm text-zinc-500">
        {listing.description}
      </p>
      <div className="mt-auto flex items-end justify-between">
        <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
          {formatRubles(listing.price)} ₽
        </p>
        <span className="text-sm text-zinc-500">@{listing.seller.username}</span>
      </div>
    </Link>
  );
}
