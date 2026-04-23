"use client";

import Image from "next/image";
import Link from "next/link";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CartPage() {
  const { items, total, changeQty, removeItem } = useCart();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10">
      <h1 className="text-3xl font-semibold">Корзина</h1>

      {items.length === 0 ? (
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="space-y-4 p-8">
            <p className="text-zinc-300">Ваша корзина пока пуста.</p>
            <Link
              href="/catalog"
              className="inline-flex h-9 w-fit items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Перейти в каталог
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            {items.map((item) => (
              <Card key={item.productId} className="border-zinc-800 bg-zinc-900 text-zinc-100">
                <CardContent className="flex gap-4 p-4">
                  <div className="relative h-24 w-24 overflow-hidden rounded-xl">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <Link href={`/product/${item.slug}`} className="font-medium hover:underline">
                        {item.name}
                      </Link>
                      <p className="text-sm text-zinc-400">{new Intl.NumberFormat("ru-RU").format(item.price)} ₽</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        className="border-zinc-700 bg-transparent text-zinc-100 hover:bg-zinc-800"
                        onClick={() => changeQty(item.productId, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        className="border-zinc-700 bg-transparent text-zinc-100 hover:bg-zinc-800"
                        onClick={() => changeQty(item.productId, item.quantity + 1)}
                      >
                        +
                      </Button>
                      <Button variant="ghost" onClick={() => removeItem(item.productId)}>
                        Удалить
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="h-fit border-zinc-800 bg-zinc-900 text-zinc-100">
            <CardContent className="space-y-4 p-6">
              <p className="text-zinc-400">Сумма заказа</p>
              <div className="flex items-center justify-between text-lg">
                <span>Итого:</span>
                <span className="font-semibold">{new Intl.NumberFormat("ru-RU").format(total)} ₽</span>
              </div>
              <Link
                href="/checkout"
                className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
              >
                Оформить заказ
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
