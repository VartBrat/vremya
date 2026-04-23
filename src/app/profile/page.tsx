"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, MapPin, Mail, Pencil, Phone, ShoppingBag, ShoppingBasket, UserRound } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Order = {
  id: number;
  createdAt: string;
  email: string;
  total: number;
  status: string;
};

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

function formatRub(amount: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { count } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ phone?: string }>({});
  const [formValues, setFormValues] = useState({
    name: user?.name ?? "",
    phone: user?.phone ? formatRussianPhone(user.phone) : "+7 (495) 123-45-67",
    address: user?.address || "г. Москва, ул. Тверская, 12",
  });

  const orders = useMemo(() => {
    if (!user) return [];
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    return parsed.filter((order) => order.email === user.email).slice(0, 3);
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="space-y-4 p-6">
            <p className="text-zinc-300">Войдите в аккаунт, чтобы открыть профиль.</p>
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Войти
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const displayedName = user.name || "Иван Петров";
  const displayedPhone = user.phone ? formatRussianPhone(user.phone) : "+7 (495) 123-45-67";
  const displayedAddress = user.address || "г. Москва, ул. Тверская, 12";

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { phone?: string } = {};
    if (!phoneRegex.test(formValues.phone)) {
      nextErrors.phone = "Телефон должен быть в формате +7 (999) 123-45-67.";
    }
    setErrors(nextErrors);
    if (nextErrors.phone) {
      setMessage("Проверьте корректность номера телефона.");
      return;
    }

    const result = updateProfile(formValues);
    setMessage(result.message);
    if (result.ok) {
      setIsEditing(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-10">
      <Card className="border-zinc-800 bg-zinc-900/80">
        <CardContent className="space-y-6 p-6">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="flex size-16 items-center justify-center rounded-full bg-amber-500/90 text-zinc-950">
                <UserRound className="size-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">{displayedName}</h1>
                <p className="text-zinc-400">Постоянный клиент</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-zinc-700 bg-zinc-800/50 text-zinc-100 hover:bg-zinc-700"
              onClick={() => {
                setIsEditing((prev) => !prev);
                setMessage("");
                setErrors({});
              }}
            >
              <Pencil className="size-4" />
              {isEditing ? "Отменить" : "Редактировать"}
            </Button>
          </div>

          {isEditing ? (
            <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSave}>
              <div className="space-y-2">
                <Label htmlFor="profile-name">Имя</Label>
                <Input
                  id="profile-name"
                  value={formValues.name}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, name: event.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-phone">Телефон</Label>
                <Input
                  id="profile-phone"
                  placeholder="+7 (999) 123-45-67"
                  value={formValues.phone}
                  onChange={(event) =>
                    setFormValues((prev) => ({
                      ...prev,
                      phone: formatRussianPhone(event.target.value),
                    }))
                  }
                  required
                />
                {errors.phone ? <p className="text-xs text-red-400">{errors.phone}</p> : null}
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="profile-address">Адрес</Label>
                <Input
                  id="profile-address"
                  value={formValues.address}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, address: event.target.value }))}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
                  Сохранить изменения
                </Button>
              </div>
            </form>
          ) : (
            <div className="grid gap-4 text-lg md:grid-cols-2">
              <div>
                <p className="mb-1 text-sm text-zinc-400">Email</p>
                <p className="flex items-center gap-2">
                  <Mail className="size-4 text-amber-500" />
                  {user.email}
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm text-zinc-400">Адрес</p>
                <p className="flex items-center gap-2">
                  <MapPin className="size-4 text-amber-500" />
                  {displayedAddress}
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm text-zinc-400">Телефон</p>
                <p className="flex items-center gap-2">
                  <Phone className="size-4 text-amber-500" />
                  {displayedPhone}
                </p>
              </div>
            </div>
          )}
          {message ? <p className="text-sm text-zinc-300">{message}</p> : null}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-zinc-800 bg-zinc-900/80">
          <CardContent className="p-6">
            <p className="mb-2 flex items-center gap-2 text-3xl font-semibold">
              <span className="rounded-lg bg-amber-500/10 p-2">
                <ShoppingBag className="size-5 text-amber-500" />
              </span>
              {orders.length}
            </p>
            <p className="text-zinc-400">Заказов</p>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/80">
          <CardContent className="p-6">
            <p className="mb-2 flex items-center gap-2 text-3xl font-semibold">
              <span className="rounded-lg bg-amber-500/10 p-2">
                <Heart className="size-5 text-amber-500" />
              </span>
              8
            </p>
            <p className="text-zinc-400">Избранное</p>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/80">
          <CardContent className="p-6">
            <p className="mb-2 flex items-center gap-2 text-3xl font-semibold">
              <span className="rounded-lg bg-amber-500/10 p-2">
                <ShoppingBasket className="size-5 text-amber-500" />
              </span>
              {count}
            </p>
            <p className="text-zinc-400">В корзине</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-zinc-800 bg-zinc-900/80">
        <CardHeader>
          <CardTitle>Последние заказы</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orders.length === 0 ? (
            <p className="text-zinc-400">Заказов пока нет.</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-800/70 px-4 py-3"
              >
                <div>
                  <p className="font-semibold">Заказ #{order.id}</p>
                  <p className="text-sm text-zinc-400">
                    {new Date(order.createdAt).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatRub(order.total)}</p>
                  <p className={order.status === "created" ? "text-amber-400" : "text-emerald-400"}>
                    {order.status === "created" ? "В обработке" : "Доставлен"}
                  </p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <div>
        <Link
          href="/orders"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-700 px-4 text-sm font-medium text-zinc-100 hover:bg-zinc-800"
        >
          Смотреть все заказы
        </Link>
      </div>
    </div>
  );
}
