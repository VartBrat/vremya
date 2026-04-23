import { and, asc, desc, eq } from "drizzle-orm";

import { db, ensureDatabaseSeeded } from "@/db/client";
import { categoriesTable, productImagesTable, productsTable } from "@/db/schema";

export type StoreProduct = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice: number | null;
  category: string;
  stock: number;
  isFeatured: boolean;
  image: string;
};

export async function getAllProducts(categorySlug?: string): Promise<StoreProduct[]> {
  await ensureDatabaseSeeded();

  const rows = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      slug: productsTable.slug,
      description: productsTable.description,
      price: productsTable.price,
      oldPrice: productsTable.oldPrice,
      stock: productsTable.stock,
      isFeatured: productsTable.isFeatured,
      category: categoriesTable.name,
      image: productImagesTable.url,
    })
    .from(productsTable)
    .innerJoin(categoriesTable, eq(categoriesTable.id, productsTable.categoryId))
    .innerJoin(productImagesTable, eq(productImagesTable.productId, productsTable.id))
    .where(categorySlug ? eq(categoriesTable.slug, categorySlug) : undefined)
    .orderBy(desc(productsTable.isFeatured), asc(productsTable.id));

  return rows.map((row) => ({
    ...row,
    oldPrice: row.oldPrice ?? null,
  }));
}

export async function getFeaturedProducts(): Promise<StoreProduct[]> {
  await ensureDatabaseSeeded();

  const rows = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      slug: productsTable.slug,
      description: productsTable.description,
      price: productsTable.price,
      oldPrice: productsTable.oldPrice,
      stock: productsTable.stock,
      isFeatured: productsTable.isFeatured,
      category: categoriesTable.name,
      image: productImagesTable.url,
    })
    .from(productsTable)
    .innerJoin(categoriesTable, eq(categoriesTable.id, productsTable.categoryId))
    .innerJoin(productImagesTable, eq(productImagesTable.productId, productsTable.id))
    .where(eq(productsTable.isFeatured, true))
    .orderBy(asc(productsTable.id));

  return rows.map((row) => ({
    ...row,
    oldPrice: row.oldPrice ?? null,
  }));
}

export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  await ensureDatabaseSeeded();

  const rows = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      slug: productsTable.slug,
      description: productsTable.description,
      price: productsTable.price,
      oldPrice: productsTable.oldPrice,
      stock: productsTable.stock,
      isFeatured: productsTable.isFeatured,
      category: categoriesTable.name,
      image: productImagesTable.url,
    })
    .from(productsTable)
    .innerJoin(categoriesTable, eq(categoriesTable.id, productsTable.categoryId))
    .innerJoin(
      productImagesTable,
      and(eq(productImagesTable.productId, productsTable.id), eq(productImagesTable.sortOrder, 0)),
    )
    .where(eq(productsTable.slug, slug))
    .limit(1);

  const item = rows.at(0);
  if (!item) return null;

  return {
    ...item,
    oldPrice: item.oldPrice ?? null,
  };
}

export async function getCategories() {
  await ensureDatabaseSeeded();

  return db.select().from(categoriesTable).orderBy(asc(categoriesTable.name));
}
