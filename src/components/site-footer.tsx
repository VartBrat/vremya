import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Play, Send } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 text-sm text-zinc-400">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-zinc-100">
              <span className="flex size-7 items-center justify-center rounded-full bg-amber-500 font-bold text-zinc-900">
                V
              </span>
              VREMYA
            </div>
            <p>Эксклюзивные швейцарские часы для истинных ценителей времени и стиля.</p>
            <div className="flex gap-2">
              {[MessageCircle, Send, Play].map((Icon, index) => (
                <span
                  key={index}
                  className="flex size-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/70"
                >
                  <Icon className="size-4 text-zinc-300" />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-semibold text-zinc-100">Магазин</p>
            <div className="space-y-2">
              <Link className="block hover:text-zinc-100" href="/catalog">
                Мужские часы
              </Link>
              <Link className="block hover:text-zinc-100" href="/catalog?category=classic">
                Женские часы
              </Link>
              <Link className="block hover:text-zinc-100" href="/catalog?category=luxury">
                Люкс коллекция
              </Link>
              <Link className="block hover:text-zinc-100" href="/catalog?category=sport">
                Смарт-часы
              </Link>
              <Link className="block hover:text-zinc-100" href="/catalog">
                Аксессуары
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-semibold text-zinc-100">Информация</p>
            <div className="space-y-2">
              <Link className="block hover:text-zinc-100" href="/about">
                О компании
              </Link>
              <Link className="block hover:text-zinc-100" href="/contact">
                Доставка
              </Link>
              <Link className="block hover:text-zinc-100" href="/contact">
                Возврат товара
              </Link>
              <Link className="block hover:text-zinc-100" href="/contact">
                Гарантия
              </Link>
              <Link className="block hover:text-zinc-100" href="/contact">
                Контакты
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-semibold text-zinc-100">Контакты</p>
            <div className="space-y-2.5">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 text-amber-500" />
                г. Москва, ул. Тверская, 12
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 text-amber-500" />
                +7 (495) 123-45-67
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-amber-500" />
                info@timeelite.ru
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-zinc-800 pt-5 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 VREMYA. Все права защищены.</p>
          <div className="flex gap-5">
            <Link className="hover:text-zinc-200" href="/contact">
              Политика конфиденциальности
            </Link>
            <Link className="hover:text-zinc-200" href="/contact">
              Условия использования
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
