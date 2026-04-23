"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const result = login(email, password);
    setMessage(result.message);
    if (result.ok) {
      router.push("/profile");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-md px-4 py-10">
      <Card className="w-full border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle>Вход</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Пароль</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
              Войти
            </Button>
          </form>

          {message ? <p className="text-sm text-zinc-300">{message}</p> : null}
          <p className="text-sm text-zinc-400">
            Нет аккаунта?{" "}
            <Link href="/register" className="text-zinc-100 underline-offset-4 hover:underline">
              Зарегистрируйтесь
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
