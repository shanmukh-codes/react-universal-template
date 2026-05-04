import { Outlet } from 'react-router-dom'

/**
 * Layout for public (unauthenticated) pages.
 * Add a shared header, footer, or nav here.
 * <Outlet /> renders the matched child route.
 */
export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <header className="border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
          My App
        </span>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 px-6 py-4 text-xs text-gray-400 text-center">
        © {new Date().getFullYear()} My App
      </footer>
    </div>
  )
}
