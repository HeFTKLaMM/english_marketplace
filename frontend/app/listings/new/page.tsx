"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, useAuth } from "@/context/auth-context";
import { createListing, publishListing } from "@/lib/listings-api";
import { CATEGORIES, LEVELS } from "@/types/listing";

export default function NewListingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const action = String(form.get("action"));

    try {
      const previewUrl = String(form.get("previewUrl") || "").trim();
      const listing = await createListing({
        title: String(form.get("title")),
        description: String(form.get("description")),
        level: String(form.get("level")),
        category: String(form.get("category")),
        priceRubles: Number(form.get("priceRubles")),
        ...(previewUrl ? { previewUrl } : {}),
      });

      if (action === "publish") {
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

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Новое объявление</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <label className="block text-sm font-medium">
          Название
          <input
            name="title"
            required
            minLength={3}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        <label className="block text-sm font-medium">
          Описание (мин. 20 символов)
          <textarea
            name="description"
            required
            minLength={20}
            rows={5}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-medium">
            Уровень
            <select
              name="level"
              required
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Категория
            <select
              name="category"
              required
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium">
          Цена, ₽
          <input
            name="priceRubles"
            type="number"
            required
            min={1}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        <label className="block text-sm font-medium">
          Ссылка на демо (необязательно)
          <input
            name="previewUrl"
            type="url"
            placeholder="https://..."
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="submit"
            name="action"
            value="draft"
            disabled={pending}
            className="flex-1 rounded-lg border border-zinc-300 py-2.5 hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Сохранить черновик
          </button>
          <button
            type="submit"
            name="action"
            value="publish"
            disabled={pending}
            className="flex-1 rounded-lg bg-emerald-600 py-2.5 font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            Опубликовать
          </button>
        </div>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link href="/my-listings" className="text-emerald-600 hover:underline">
          Мои объявления
        </Link>
      </p>
    </div>
  );
}
