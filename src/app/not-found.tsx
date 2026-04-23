import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-4 py-20 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">404</p>
      <h1 className="text-4xl font-semibold">Страница не найдена</h1>
      <p className="text-zinc-400">Запрошенный маршрут недоступен в текущей сборке.</p>
      <Link
        href="/"
        className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
      >
        На главную
      </Link>
    </div>
  );
}
