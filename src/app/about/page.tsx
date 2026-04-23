export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-semibold">О компании ВРЕМЯ</h1>
      <p className="text-zinc-300">
        ВРЕМЯ (VREMYA) - концепт интернет-магазина часов, разработанный в рамках курсового проекта. Приложение
        демонстрирует современную frontend-архитектуру с Next.js, типизированными компонентами и переиспользуемыми
        UI-элементами.
      </p>
      <p className="text-zinc-400">
        В текущей версии используется демонстрационный каталог и учебный сценарий оформления заказа без подключения
        реального эквайринга.
      </p>
    </div>
  );
}
