"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import AuthForm, { FormField } from "@/components/AuthForm";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget);
    await login(
      String(form.get("email")),
      String(form.get("password")),
    );
    router.push("/profile");
  }

  return (
    <AuthForm
      title="Вход"
      submitLabel="Войти"
      alternateHref="/register"
      alternateText="Нет аккаунта? Зарегистрироваться"
      onSubmit={handleSubmit}
    >
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
      />
      <FormField
        label="Пароль"
        name="password"
        type="password"
        autoComplete="current-password"
        minLength={8}
      />
    </AuthForm>
  );
}
