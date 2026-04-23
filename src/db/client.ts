import fs from "node:fs";
import path from "node:path";

import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

import { categoriesTable, productImagesTable, productsTable } from "@/db/schema";

const dataDir = path.join(process.cwd(), "data");
const sqlitePath = path.join(dataDir, "store.db");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const client = createClient({
  url: `file:${sqlitePath}`,
});

export const db = drizzle(client);

const categoriesSeed = [
  { name: "Люкс", slug: "luxury" },
  { name: "Спорт", slug: "sport" },
  { name: "Классика", slug: "classic" },
];

const productsSeed = [
  {
    name: "Нуар Хронограф",
    slug: "noir-chronograph",
    description:
      "Премиальный черный хронограф с сапфировым стеклом, защитой 100м и сменным кожаным ремешком.",
    price: 499,
    oldPrice: 579,
    categorySlug: "luxury",
    stock: 7,
    isFeatured: true,
    image: "/images/products/noir-chronograph.jpg",
  },
  {
    name: "Фантом Дайвер",
    slug: "phantom-diver",
    description:
      "Дайверская модель из матовой стали для активного ритма: светонакопительные метки и прочный безель.",
    price: 369,
    oldPrice: 429,
    categorySlug: "sport",
    stock: 11,
    isFeatured: true,
    image: "/images/products/phantom-diver.jpg",
  },
  {
    name: "Полночный Минимал",
    slug: "midnight-minimal",
    description:
      "Тонкий минималистичный силуэт с глубоким черным циферблатом и сатинированным корпусом.",
    price: 289,
    oldPrice: null,
    categorySlug: "classic",
    stock: 15,
    isFeatured: true,
    image: "/images/products/midnight-minimal.jpg",
  },
  {
    name: "Обсидиан GMT",
    slug: "obsidian-gmt",
    description:
      "GMT-модель для путешествий с защитой от царапин и браслетом в графитовом цвете.",
    price: 559,
    oldPrice: 619,
    categorySlug: "luxury",
    stock: 4,
    isFeatured: false,
    image: "/images/products/obsidian-gmt.jpg",
  },
  {
    name: "Велосити Про",
    slug: "velocity-pro",
    description:
      "Спортивные часы с тахиметрической шкалой и текстурным силиконовым ремешком.",
    price: 339,
    oldPrice: null,
    categorySlug: "sport",
    stock: 9,
    isFeatured: false,
    image: "/images/products/velocity-pro.jpg",
  },
  {
    name: "Эфир Классик",
    slug: "aether-classic",
    description:
      "Классический корпус с полировкой, черным кожаным ремешком и аккуратным окном даты.",
    price: 319,
    oldPrice: 359,
    categorySlug: "classic",
    stock: 13,
    isFeatured: false,
    image: "/images/products/aether-classic.jpg",
  },
];

let hasSeeded = false;

async function syncCatalogData() {
  for (const category of categoriesSeed) {
    await client.execute({
      sql: "UPDATE categories SET name = ? WHERE slug = ?",
      args: [category.name, category.slug],
    });
  }

  for (const product of productsSeed) {
    await client.execute({
      sql: "UPDATE products SET name = ?, description = ? WHERE slug = ?",
      args: [product.name, product.description, product.slug],
    });

    await client.execute({
      sql: `
        UPDATE product_images
        SET url = ?, alt = ?
        WHERE product_id = (SELECT id FROM products WHERE slug = ? LIMIT 1)
      `,
      args: [product.image, product.name, product.slug],
    });
  }
}

export async function ensureDatabaseSeeded() {
  if (hasSeeded) return;

  await client.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at INTEGER NOT NULL
      );
    `);

  await client.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE
      );
    `);

  await client.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        old_price REAL,
        category_id INTEGER NOT NULL,
        stock INTEGER NOT NULL DEFAULT 0,
        is_featured INTEGER NOT NULL DEFAULT 0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY(category_id) REFERENCES categories(id)
      );
    `);

  await client.execute(`
      CREATE TABLE IF NOT EXISTS product_images (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        url TEXT NOT NULL,
        alt TEXT NOT NULL,
        sort_order INTEGER NOT NULL DEFAULT 0,
        FOREIGN KEY(product_id) REFERENCES products(id)
      );
    `);

  const existing = await client.execute("SELECT COUNT(*) as count FROM products");
  const count = Number(existing.rows.at(0)?.count ?? 0);

  if (count > 0) {
    await syncCatalogData();
    hasSeeded = true;
    return;
  }

  const categoryRows = await db.insert(categoriesTable).values(categoriesSeed).returning();
  const categoryMap = new Map(categoryRows.map((row) => [row.slug, row.id]));

  const insertedProducts = await db
    .insert(productsTable)
    .values(
      productsSeed.map((product) => ({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        oldPrice: product.oldPrice,
        categoryId: categoryMap.get(product.categorySlug) ?? categoryRows[0].id,
        stock: product.stock,
        isFeatured: product.isFeatured,
        createdAt: new Date(),
      })),
    )
    .returning();

  await db.insert(productImagesTable).values(
    insertedProducts.map((product) => {
      const match = productsSeed.find((item) => item.slug === product.slug);

      return {
        productId: product.id,
        url: match?.image ?? "",
        alt: product.name,
        sortOrder: 0,
      };
    }),
  );

  await syncCatalogData();
  hasSeeded = true;
}
