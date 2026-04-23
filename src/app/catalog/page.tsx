import { ProductCard } from "@/components/product-card";
import { getAllProducts, getCategories } from "@/lib/store";

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function CatalogPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category;

  const [products, categories] = await Promise.all([getAllProducts(category), getCategories()]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Каталог</h1>
        <p className="text-zinc-400">Премиальные часы в темной минималистичной эстетике.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href="/catalog"
          className={`rounded-full border px-4 py-2 text-sm ${
            !category ? "border-zinc-100 bg-zinc-100 text-zinc-900" : "border-zinc-700 text-zinc-300"
          }`}
        >
          Все
        </a>
        {categories.map((item) => (
          <a
            key={item.id}
            href={`/catalog?category=${item.slug}`}
            className={`rounded-full border px-4 py-2 text-sm ${
              category === item.slug
                ? "border-zinc-100 bg-zinc-100 text-zinc-900"
                : "border-zinc-700 text-zinc-300"
            }`}
          >
            {item.name}
          </a>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
