"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, LEVELS } from "@/types/listing";

export default function CatalogFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(params.toString() ? `/?${params}` : "/");
  }

  return (
    <form
      className="mb-8 flex flex-wrap gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-zinc-500">Уровень</span>
        <select
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          value={searchParams.get("level") ?? ""}
          onChange={(e) => update("level", e.target.value)}
        >
          <option value="">Все</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-zinc-500">Категория</span>
        <select
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          value={searchParams.get("category") ?? ""}
          onChange={(e) => update("category", e.target.value)}
        >
          <option value="">Все</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-zinc-500">Цена от, ₽</span>
        <input
          type="number"
          min={1}
          className="w-24 rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          defaultValue={searchParams.get("minPriceRubles") ?? ""}
          onBlur={(e) => update("minPriceRubles", e.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-zinc-500">Цена до, ₽</span>
        <input
          type="number"
          min={1}
          className="w-24 rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
          defaultValue={searchParams.get("maxPriceRubles") ?? ""}
          onBlur={(e) => update("maxPriceRubles", e.target.value)}
        />
      </label>
    </form>
  );
}
