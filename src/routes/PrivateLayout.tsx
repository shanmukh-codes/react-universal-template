import { Outlet, Navigate } from 'react-router-dom'

/**
 * Layout for authenticated pages.
 * Replace the `isAuthenticated` check with your real auth logic
 * (e.g. read from Zustand store, check a token, etc.)
 *
 * <Outlet /> renders the matched child route.
 */
function useAuth() {
  // ⚠️  TODO: Replace this with your real auth check before adding private routes.
  // Example with Zustand: const { user } = useAuthStore()
  // Example with a token:  const isAuthenticated = !!localStorage.getItem('token')
  const isAuthenticated = false
  return { isAuthenticated }
}

export default function PrivateLayout() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen flex bg-white dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="w-56 border-r border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-2">
        <span className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-4">
          My App
        </span>
        {/* Add nav links here */}
      </aside>

      {/* Page content */}
      <div className="flex-1 flex flex-col">
        <header className="border-b border-gray-200 dark:border-gray-800 px-6 py-4" />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
