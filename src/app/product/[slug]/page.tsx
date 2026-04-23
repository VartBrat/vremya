import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { getProductBySlug } from "@/lib/store";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
      <div className="relative h-[420px] overflow-hidden rounded-3xl border border-zinc-800">
        <Image src={product.image} alt={product.name} fill className="object-cover" priority />
      </div>

      <div className="space-y-5 rounded-3xl border border-zinc-800 bg-zinc-900 p-8">
        <Badge variant="outline" className="w-fit border-zinc-700 text-zinc-300">
          {product.category}
        </Badge>
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <p className="text-zinc-400">{product.description}</p>
        <div className="flex items-end gap-3">
          <p className="text-3xl font-semibold">{new Intl.NumberFormat("ru-RU").format(product.price)} ₽</p>
          {product.oldPrice ? (
            <p className="text-zinc-500 line-through">{new Intl.NumberFormat("ru-RU").format(product.oldPrice)} ₽</p>
          ) : null}
        </div>
        <p className="text-sm text-zinc-400">В наличии: {product.stock}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <AddToCartButton
            productId={product.id}
            name={product.name}
            slug={product.slug}
            image={product.image}
            price={product.price}
            className="h-10 rounded-lg border border-zinc-300 bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
          />
          <Link
            href="/catalog"
            className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-lg border border-zinc-700 bg-transparent px-4 text-sm font-medium text-zinc-100 transition hover:bg-zinc-800"
          >
            Назад в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
