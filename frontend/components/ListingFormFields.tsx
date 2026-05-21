import { CATEGORIES, LEVELS } from "@/types/listing";

export type ListingFormValues = {
  title: string;
  description: string;
  level: string;
  category: string;
  priceRubles: number;
  previewUrl: string;
};

type Props = {
  defaults: ListingFormValues;
};

export function parseListingForm(form: FormData): ListingFormValues {
  const previewUrl = String(form.get("previewUrl") || "").trim();
  return {
    title: String(form.get("title")),
    description: String(form.get("description")),
    level: String(form.get("level")),
    category: String(form.get("category")),
    priceRubles: Number(form.get("priceRubles")),
    previewUrl,
  };
}

export function listingToFormValues(listing: {
  title: string;
  description: string;
  level: string;
  category: string;
  price: number;
  previewUrl: string | null;
}): ListingFormValues {
  return {
    title: listing.title,
    description: listing.description,
    level: listing.level,
    category: listing.category,
    priceRubles: Math.round(listing.price / 100),
    previewUrl: listing.previewUrl ?? "",
  };
}

export default function ListingFormFields({ defaults }: Props) {
  return (
    <>
      <label className="block text-sm font-medium">
        Название
        <input
          name="title"
          required
          minLength={3}
          defaultValue={defaults.title}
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
          defaultValue={defaults.description}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="block text-sm font-medium">
          Уровень
          <select
            name="level"
            required
            defaultValue={defaults.level}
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
            defaultValue={defaults.category}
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
          defaultValue={defaults.priceRubles}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>
      <label className="block text-sm font-medium">
        Ссылка на демо (необязательно)
        <input
          name="previewUrl"
          type="url"
          placeholder="https://..."
          defaultValue={defaults.previewUrl}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>
    </>
  );
}
