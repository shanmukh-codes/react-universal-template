import { Routes, Route } from 'react-router-dom'
import PublicLayout from './PublicLayout'
import PrivateLayout from './PrivateLayout'
import HomePage from '../features/home/HomePage'

/**
 * Central route config.
 * - Public routes are wrapped in PublicLayout (header + footer, no auth required)
 * - Private routes are wrapped in PrivateLayout (sidebar nav, requires auth)
 *
 * Add new routes here. Create a new feature folder in src/features/ for each page.
 */
export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/login" element={<LoginPage />} /> */}
      </Route>

      {/* Private routes — wrap with your auth guard inside PrivateLayout */}
      <Route element={<PrivateLayout />}>
        {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
        {/* <Route path="/settings" element={<SettingsPage />} /> */}
      </Route>
    </Routes>
  )
}
