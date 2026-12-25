import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { ComingSoonPage } from '../features/ComingSoonPage'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { NAV_SECTIONS } from '../constants/navigation'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        {NAV_SECTIONS.flatMap((s) => s.items).map((item) => (
          <Route key={item.path} path={item.path.slice(1)} element={<ComingSoonPage title={item.label} />} />
        ))}
        <Route path="*" element={<ComingSoonPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}
