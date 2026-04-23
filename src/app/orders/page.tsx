"use client";

import { useMemo } from "react";

import { useAuth } from "@/components/auth-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Order = {
  id: number;
  createdAt: string;
  email: string;
  total: number;
  status: string;
  items: Array<{ name: string; quantity: number; price: number }>;
};

const ORDERS_KEY = "vremya-orders";

export default function OrdersPage() {
  const { user } = useAuth();
  const orders = useMemo(() => {
    if (!user) return [];
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    return parsed.filter((order) => order.email === user.email);
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="p-6 text-zinc-300">Войдите в аккаунт, чтобы посмотреть историю заказов.</CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-semibold">Заказы</h1>
      {orders.length === 0 ? (
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="p-6 text-zinc-300">Заказов пока нет.</CardContent>
        </Card>
      ) : (
        orders.map((order) => (
          <Card key={order.id} className="border-zinc-800 bg-zinc-900">
            <CardHeader className="pb-3">
              <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
                <span>Заказ #{order.id}</span>
                <span className="text-zinc-400">{new Date(order.createdAt).toLocaleString()}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-zinc-300">
              {order.items.map((item) => (
                <p key={`${order.id}-${item.name}`}>
                  {item.name} x {item.quantity} - {new Intl.NumberFormat("ru-RU").format(item.price * item.quantity)} ₽
                </p>
              ))}
              <p className="pt-2 font-semibold">Итого: {new Intl.NumberFormat("ru-RU").format(order.total)} ₽</p>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
