import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { getFeaturedProducts } from "@/lib/store";

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10">
      <section className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-8 md:p-14">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">Коллекция 2026</p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
          Точные часы для уверенного стиля каждый день.
        </h1>
        <p className="mt-5 max-w-xl text-zinc-400">
          Премиальные модели в темной эстетике: минимализм, надежность и комфорт в городском ритме.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/catalog"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-300"
          >
            В каталог
          </Link>
          <Link
            href="/about"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-4 text-sm font-medium text-zinc-100 hover:bg-zinc-900"
          >
            О компании
          </Link>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Популярные модели</h2>
          <Link href="/catalog" className="text-sm text-zinc-300 hover:text-zinc-100">
            Смотреть все
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
