"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const ORDERS_KEY = "vremya-orders";

const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

function formatRussianPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const normalized = digits.startsWith("8") ? `7${digits.slice(1)}` : digits;
  const trimmed = normalized.startsWith("7") ? normalized.slice(1, 11) : normalized.slice(0, 10);

  let result = "+7";
  if (trimmed.length > 0) result += ` (${trimmed.slice(0, 3)}`;
  if (trimmed.length >= 3) result += ")";
  if (trimmed.length > 3) result += ` ${trimmed.slice(3, 6)}`;
  if (trimmed.length > 6) result += `-${trimmed.slice(6, 8)}`;
  if (trimmed.length > 8) result += `-${trimmed.slice(8, 10)}`;

  return result;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState({
    name: user?.name ?? "",
    phone: user?.phone ? formatRussianPhone(user.phone) : "+7 ",
    city: "Москва",
    street: "",
    house: "",
    apartment: "",
    note: "",
  });

  const totalLabel = useMemo(() => `${new Intl.NumberFormat("ru-RU").format(total)} ₽`, [total]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user) {
      setMessage("Для оформления заказа необходимо войти в аккаунт.");
      return;
    }

    if (items.length === 0) {
      setMessage("Корзина пуста.");
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (!/^[А-Яа-яЁё\s-]{2,}$/.test(formState.name.trim())) {
      nextErrors.name = "Введите имя на русском языке.";
    }
    if (!phoneRegex.test(formState.phone)) {
      nextErrors.phone = "Введите телефон в формате +7 (999) 123-45-67.";
    }
    if (formState.city.trim().length < 2) {
      nextErrors.city = "Укажите город.";
    }
    if (formState.street.trim().length < 3) {
      nextErrors.street = "Укажите улицу.";
    }
    if (!/^\d+[а-яА-Яa-zA-Z0-9/-]*$/.test(formState.house.trim())) {
      nextErrors.house = "Введите корректный номер дома.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage("Проверьте корректность заполнения полей.");
      return;
    }

    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      email: user.email,
      name: formState.name.trim(),
      phone: formState.phone,
      address: `г. ${formState.city.trim()}, ул. ${formState.street.trim()}, д. ${formState.house.trim()}${
        formState.apartment.trim() ? `, кв. ${formState.apartment.trim()}` : ""
      }`,
      note: formState.note.trim(),
      total,
      items,
      status: "created",
    };

    const existingRaw = localStorage.getItem(ORDERS_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as typeof order[]) : [];
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...existing]));

    clearCart();
    setMessage("Заказ успешно оформлен.");
    setTimeout(() => router.push("/orders"), 900);
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <h1 className="text-3xl font-semibold">Оформление заказа</h1>

      {!user ? (
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="space-y-4 p-6">
            <p className="text-zinc-300">Для оформления заказа нужен аккаунт.</p>
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Перейти ко входу
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="space-y-6 p-6">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">ФИО получателя</Label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                  required
                />
                {errors.name ? <p className="text-xs text-red-400">{errors.name}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Телефон</Label>
                <Input
                  id="phone"
                  name="phone"
                  placeholder="+7 (999) 123-45-67"
                  value={formState.phone}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, phone: formatRussianPhone(event.target.value) }))
                  }
                  required
                />
                {errors.phone ? <p className="text-xs text-red-400">{errors.phone}</p> : null}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="city">Город</Label>
                  <Input
                    id="city"
                    value={formState.city}
                    onChange={(event) => setFormState((prev) => ({ ...prev, city: event.target.value }))}
                    required
                  />
                  {errors.city ? <p className="text-xs text-red-400">{errors.city}</p> : null}
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="street">Улица</Label>
                  <Input
                    id="street"
                    value={formState.street}
                    onChange={(event) => setFormState((prev) => ({ ...prev, street: event.target.value }))}
                    required
                  />
                  {errors.street ? <p className="text-xs text-red-400">{errors.street}</p> : null}
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="house">Дом</Label>
                  <Input
                    id="house"
                    value={formState.house}
                    onChange={(event) => setFormState((prev) => ({ ...prev, house: event.target.value }))}
                    required
                  />
                  {errors.house ? <p className="text-xs text-red-400">{errors.house}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apartment">Квартира (необязательно)</Label>
                  <Input
                    id="apartment"
                    value={formState.apartment}
                    onChange={(event) => setFormState((prev) => ({ ...prev, apartment: event.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="note">Комментарий к заказу</Label>
                <Textarea
                  id="note"
                  value={formState.note}
                  onChange={(event) => setFormState((prev) => ({ ...prev, note: event.target.value }))}
                />
              </div>
              <div className="flex items-center justify-between text-lg">
                <span>Сумма заказа</span>
                <span className="font-semibold">{totalLabel}</span>
              </div>
              <Button type="submit" className="w-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
                Подтвердить заказ
              </Button>
            </form>

            {message ? <p className="text-sm text-zinc-300">{message}</p> : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
