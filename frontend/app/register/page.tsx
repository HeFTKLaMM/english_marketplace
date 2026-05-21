"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import AuthForm, { FormField } from "@/components/AuthForm";
import { useAuth } from "@/context/auth-context";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget);
    await register(
      String(form.get("email")),
      String(form.get("password")),
      String(form.get("username")),
    );
    router.push("/profile");
  }

  return (
    <AuthForm
      title="Регистрация"
      submitLabel="Создать аккаунт"
      alternateHref="/login"
      alternateText="Уже есть аккаунт? Войти"
      onSubmit={handleSubmit}
    >
      <FormField
        label="Имя пользователя"
        name="username"
        autoComplete="username"
        minLength={3}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
      />
      <FormField
        label="Пароль (мин. 8 символов)"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
      />
    </AuthForm>
  );
}
