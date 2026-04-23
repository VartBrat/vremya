"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { LogOut, ShoppingCart, UserCircle2 } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/about", label: "О нас" },
  { href: "/contact", label: "Контакты" },
];

export function SiteHeader() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const visibleUser = isHydrated ? user : null;

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/90 bg-zinc-950/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-[0.2em] text-zinc-100">
          VREMYA
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
          >
            <ShoppingCart className="size-4" />
            Корзина ({count})
          </Link>

          {visibleUser ? (
            <>
              <Link
                href="/profile"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
              >
                <UserCircle2 className="size-4" />
                {visibleUser.name}
              </Link>
              <Button variant="ghost" className="text-zinc-200 hover:bg-zinc-900" onClick={logout}>
                <LogOut className="size-4" />
                Выйти
              </Button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Войти
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
