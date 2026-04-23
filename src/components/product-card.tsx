import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { Card, CardContent } from "@/components/ui/card";
import type { StoreProduct } from "@/lib/store";

export function ProductCard({ product }: { product: StoreProduct }) {
  const price = new Intl.NumberFormat("ru-RU").format(product.price);

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 transition duration-300 hover:border-amber-500/80">
      <Link href={`/product/${product.slug}`} className="block h-full">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />

          <button
            type="button"
            aria-label="В избранное"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 text-zinc-300 opacity-0 transition hover:text-white group-hover:opacity-100"
          >
            <Heart className="size-4" />
          </button>

          <div className="pointer-events-none absolute right-0 bottom-4 left-0 px-4">
            <AddToCartButton
              productId={product.id}
              name={product.name}
              slug={product.slug}
              image={product.image}
              price={product.price}
              preventLinkNavigation
              className="pointer-events-auto h-10 translate-y-2 rounded-xl border border-amber-500 bg-amber-500 text-white opacity-0 shadow-[0_6px_20px_rgba(245,158,11,0.35)] transition duration-300 hover:bg-amber-400 group-hover:translate-y-0 group-hover:opacity-100"
            />
          </div>
        </div>

        <CardContent className="flex grow flex-col space-y-3 p-4">
          <p className="text-xs font-semibold tracking-wide text-amber-500 uppercase">{product.category}</p>
          <h3 className="line-clamp-2 text-2xl leading-tight font-semibold">{product.name}</h3>
          <p className="mt-auto text-3xl font-bold">{price} ₽</p>
        </CardContent>
      </Link>
    </Card>
  );
}
