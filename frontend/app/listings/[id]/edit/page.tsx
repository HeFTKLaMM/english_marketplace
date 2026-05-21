"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ListingFormFields, {
  listingToFormValues,
  parseListingForm,
} from "@/components/ListingFormFields";
import { ApiError, useAuth } from "@/context/auth-context";
import {
  fetchMyListing,
  publishListing,
  updateListing,
} from "@/lib/listings-api";
import type { Listing } from "@/types/listing";
import { STATUS_LABELS } from "@/types/listing";

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading } = useAuth();
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (!user || !id) return;
    fetchMyListing(id)
      .then(setListing)
      .catch((err) =>
        setLoadError(
          err instanceof ApiError ? err.message : "Не удалось загрузить",
        ),
      );
  }, [user, id]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!listing) return;
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const action = String(form.get("action"));
    const values = parseListingForm(form);

    try {
      const previewUrl = values.previewUrl || undefined;
      await updateListing(listing.id, {
        title: values.title,
        description: values.description,
        level: values.level,
        category: values.category,
        priceRubles: values.priceRubles,
        previewUrl: previewUrl ?? null,
      });

      if (action === "publish" && listing.status === "DRAFT") {
        await publishListing(listing.id);
        router.push("/");
      } else {
        router.push("/my-listings");
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Ошибка сохранения");
    } finally {
      setPending(false);
    }
  }

  if (loading || !user) {
    return <p className="text-center text-zinc-500">Загрузка...</p>;
  }

  if (loadError) {
    return (
      <p className="text-center text-red-600">
        {loadError}{" "}
        <Link href="/my-listings" className="text-emerald-600 hover:underline">
          Назад
        </Link>
      </p>
    );
  }

  if (!listing) {
    return <p className="text-center text-zinc-500">Загрузка объявления...</p>;
  }

  if (listing.status === "BLOCKED") {
    return (
      <div className="mx-auto max-w-lg text-center">
        <p className="mb-4 text-red-600">
          Объявление заблокировано администратором. Редактирование недоступно.
        </p>
        <Link href="/my-listings" className="text-emerald-600 hover:underline">
          ← Мои объявления
        </Link>
      </div>
    );
  }

  const defaults = listingToFormValues(listing);

  return (
    <div className="mx-auto max-w-lg">
      <Link
        href="/my-listings"
        className="mb-4 inline-block text-sm text-emerald-600 hover:underline"
      >
        ← Мои объявления
      </Link>
      <h1 className="mb-2 text-2xl font-bold">Редактировать объявление</h1>
      <p className="mb-6 text-sm text-zinc-500">
        Статус: {STATUS_LABELS[listing.status] ?? listing.status}
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <ListingFormFields defaults={defaults} />
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="submit"
            name="action"
            value="save"
            disabled={pending}
            className="flex-1 rounded-lg bg-emerald-600 py-2.5 font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {pending ? "Сохранение..." : "Сохранить"}
          </button>
          {listing.status === "DRAFT" && (
            <button
              type="submit"
              name="action"
              value="publish"
              disabled={pending}
              className="flex-1 rounded-lg border border-emerald-600 py-2.5 font-medium text-emerald-700 hover:bg-emerald-50 disabled:opacity-60 dark:text-emerald-400 dark:hover:bg-emerald-950"
            >
              Сохранить и опубликовать
            </button>
          )}
        </div>
      </form>
      {listing.status === "ACTIVE" && (
        <p className="mt-4 text-center text-sm text-zinc-500">
          <Link
            href={`/listings/${listing.id}`}
            className="text-emerald-600 hover:underline"
          >
            Посмотреть в каталоге
          </Link>
        </p>
      )}
    </div>
  );
}
