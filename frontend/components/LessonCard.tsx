type Props = {
  title: string;
  level: string;
  price: number;
};

export default function LessonCard({ title, level, price }: Props) {
  return (
    <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700">
      <span className="mb-2 w-fit rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
        {level}
      </span>
      <h3 className="mb-1 text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
        ${price}
      </p>
      <button
        type="button"
        disabled
        className="mt-auto w-full cursor-not-allowed rounded-lg border border-zinc-200 py-2 text-sm text-zinc-400 dark:border-zinc-700"
        title="Скоро — нужен модуль сделок"
      >
        Купить (скоро)
      </button>
    </article>
  );
}
