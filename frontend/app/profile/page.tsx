"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";

function formatMoney(kopecks: number) {
  return (kopecks / 100).toFixed(2) + " ₽";
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <p className="text-center text-zinc-500">Загрузка профиля...</p>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Профиль</h1>
      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <p className="text-sm text-zinc-500">Имя</p>
          <p className="text-lg font-medium">@{user.username}</p>
        </div>
        <div>
          <p className="text-sm text-zinc-500">Email</p>
          <p>{user.email}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
            <p className="text-sm text-zinc-500">Доступно</p>
            <p className="text-xl font-semibold text-emerald-700 dark:text-emerald-400">
              {formatMoney(user.balanceAvailable)}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/40">
            <p className="text-sm text-zinc-500">В сделках</p>
            <p className="text-xl font-semibold text-amber-700 dark:text-amber-400">
              {formatMoney(user.balanceFrozen)}
            </p>
          </div>
        </div>
        {user.isAdmin && (
          <p className="rounded-lg bg-violet-100 px-3 py-2 text-sm text-violet-800 dark:bg-violet-950 dark:text-violet-300">
            Роль: администратор
          </p>
        )}
        <p className="text-xs text-zinc-400">
          Зарегистрирован:{" "}
          {new Date(user.createdAt).toLocaleDateString("ru-RU")}
        </p>
      </div>
      <p className="mt-6 text-center text-sm text-zinc-500">
        <Link href="/" className="text-emerald-600 hover:underline">
          ← На главную
        </Link>
      </p>
    </div>
  );
}
