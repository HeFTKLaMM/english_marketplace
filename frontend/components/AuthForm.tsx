"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ApiError } from "@/context/auth-context";

type Props = {
  title: string;
  submitLabel: string;
  alternateHref: string;
  alternateText: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  children: React.ReactNode;
};

export default function AuthForm({
  title,
  submitLabel,
  alternateHref,
  alternateText,
  onSubmit,
  children,
}: Props) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      await onSubmit(e);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Что-то пошло не так");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <h1 className="mb-6 text-2xl font-bold">{title}</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >
        {children}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-emerald-600 py-2.5 font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {pending ? "Подождите..." : submitLabel}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-zinc-500">
        <Link href={alternateHref} className="text-emerald-600 hover:underline">
          {alternateText}
        </Link>
      </p>
    </div>
  );
}

export function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  minLength,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  minLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        minLength={minLength}
        className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
      />
    </label>
  );
}
