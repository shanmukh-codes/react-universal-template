import { useAppStore } from '../../store/app.store'

export default function HomePage() {
  const { count, increment, decrement, reset } = useAppStore()

  return (
    <main className="max-w-2xl mx-auto px-6 py-12 flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          React Universal Template
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Vite · React 19 · TypeScript · Zustand · React Query · React Router · Tailwind v4
        </p>
      </div>

      {/* Zustand counter example */}
      <section
        className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 flex flex-col gap-4"
        aria-label="Counter example"
      >
        <h2 className="text-base font-medium text-gray-900 dark:text-gray-100">
          Zustand Counter
        </h2>
        <p
          className="text-5xl font-bold text-center text-violet-500"
          aria-live="polite"
        >
          {count}
        </p>
        <div className="flex gap-2 justify-center">
          <button
            type="button"
            onClick={decrement}
            aria-label="Decrement"
            className="px-5 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-violet-400 text-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-violet-500 cursor-pointer"
          >
            −
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset"
            className="px-5 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-violet-400 text-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-violet-500 cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={increment}
            aria-label="Increment"
            className="px-5 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-violet-400 text-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-violet-500 cursor-pointer"
          >
            +
          </button>
        </div>
      </section>

      {/* Next steps */}
      <section className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 flex flex-col gap-3">
        <h2 className="text-base font-medium text-gray-900 dark:text-gray-100">
          Next Steps
        </h2>
        <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400 list-disc list-inside">
          <li>Set <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">VITE_API_URL</code> in <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">.env</code></li>
          <li>Add routes in <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">src/routes/index.tsx</code></li>
          <li>Add features in <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">src/features/</code></li>
          <li>Add API hooks in <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">src/hooks/</code></li>
          <li>Add Zustand slices in <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">src/store/</code></li>
        </ul>
      </section>
    </main>
  )
}
