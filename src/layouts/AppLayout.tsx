import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '../components/layout/Sidebar'
import { Topbar } from '../components/layout/Topbar'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className="min-h-full bg-background">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-sidebar">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main id="main-content" key={pathname} className="px-gutter-md py-gutter-lg lg:px-page-margin">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
