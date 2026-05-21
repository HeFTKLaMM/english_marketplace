"use client";

import Link from "next/link";
import { useAuth } from "@/context/auth-context";

export default function Header() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-semibold tracking-tight text-emerald-700 dark:text-emerald-400"
        >
          English Marketplace
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {loading ? (
            <span className="text-zinc-400">...</span>
          ) : user ? (
            <>
              <Link
                href="/listings/new"
                className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300"
              >
                Продать
              </Link>
              <Link
                href="/my-listings"
                className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300"
              >
                Мои
              </Link>
              <Link
                href="/profile"
                className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
              >
                @{user.username}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg px-3 py-1.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700"
              >
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
