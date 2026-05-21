"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, useAuth } from "@/context/auth-context";
import { categoryLabel, formatRubles } from "@/lib/format";
import { fetchMyListings, publishListing } from "@/lib/listings-api";
import type { Listing } from "@/types/listing";
import { STATUS_LABELS } from "@/types/listing";

const statusColors: Record<string, string> = {
  DRAFT: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  ACTIVE: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  HIDDEN: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  BLOCKED: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
};

export default function MyListingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setListings(await fetchMyListings());
      setLoadError("");
    } catch (err) {
      setLoadError(
        err instanceof ApiError ? err.message : "Не удалось загрузить",
      );
    }
  }, []);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) void load();
  }, [user, load]);

  async function handlePublish(id: string) {
    setActionError("");
    setBusyId(id);
    try {
      await publishListing(id);
      await load();
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : "Не удалось опубликовать",
      );
    } finally {
      setBusyId(null);
    }
  }

  if (loading || !user) {
    return <p className="text-center text-zinc-500">Загрузка...</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Мои объявления</h1>
        <Link
          href="/listings/new"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          + Создать
        </Link>
      </div>

      {loadError && (
        <p className="mb-4 text-red-600">{loadError}</p>
      )}
      {actionError && (
        <p className="mb-4 text-red-600">{actionError}</p>
      )}

      {listings.length === 0 ? (
        <p className="text-zinc-500">
          Пока нет объявлений.{" "}
          <Link href="/listings/new" className="text-emerald-600 hover:underline">
            Создать первое
          </Link>
        </p>
      ) : (
        <ul className="space-y-4">
          {listings.map((listing) => (
            <li
              key={listing.id}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[listing.status] ?? ""}`}
                >
                  {STATUS_LABELS[listing.status] ?? listing.status}
                </span>
                <span className="text-sm text-zinc-500">
                  {listing.level} · {categoryLabel(listing.category)}
                </span>
              </div>
              <h2 className="mb-1 text-lg font-semibold">
                {listing.status === "ACTIVE" ? (
                  <Link
                    href={`/listings/${listing.id}`}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400"
                  >
                    {listing.title}
                  </Link>
                ) : (
                  listing.title
                )}
              </h2>
              <p className="mb-3 text-emerald-700 dark:text-emerald-400">
                {formatRubles(listing.price)} ₽
              </p>
              <div className="flex flex-wrap gap-2">
                {listing.status !== "BLOCKED" && (
                  <Link
                    href={`/listings/${listing.id}/edit`}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                  >
                    Редактировать
                  </Link>
                )}
                {listing.status === "DRAFT" && (
                  <button
                    type="button"
                    disabled={busyId === listing.id}
                    onClick={() => handlePublish(listing.id)}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {busyId === listing.id ? "..." : "Опубликовать"}
                  </button>
                )}
                {listing.status === "ACTIVE" && (
                  <Link
                    href={`/listings/${listing.id}`}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700"
                  >
                    Открыть
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
