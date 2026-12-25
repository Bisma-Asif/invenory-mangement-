import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { DASHBOARD_NAV, NAV_SECTIONS } from '../../constants/navigation'
import { GlobalSearch } from './GlobalSearch'
import { NotificationsMenu } from './NotificationsMenu'

interface TopbarProps {
  onMenuClick: () => void
}

const CURRENT_USER = { name: 'Tariq Mahmood', role: 'Admin', initials: 'TM' }

function findModuleLabel(pathname: string): string {
  if (pathname === DASHBOARD_NAV.path) return DASHBOARD_NAV.label
  const item = NAV_SECTIONS.flatMap((s) => s.items).find((i) => pathname.startsWith(i.path))
  return item?.label ?? 'Page not found'
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { pathname } = useLocation()
  const moduleLabel = findModuleLabel(pathname)

  return (
    <header className="sticky top-0 z-20 flex h-topbar items-center gap-gutter-md border-b border-outline-variant bg-surface px-gutter-md lg:px-page-margin">
      <button type="button" onClick={onMenuClick} className="rounded-md p-2 text-on-surface-variant hover:bg-surface-subtle lg:hidden" aria-label="Open navigation" aria-controls="app-sidebar">
        <Menu size={20} />
      </button>

      <div className="hidden min-w-0 flex-1 md:block">
        <GlobalSearch />
      </div>

      <div className="ml-auto flex items-center gap-gutter-md">
        <NotificationsMenu />
        <div className="hidden h-8 w-px bg-outline-variant sm:block" aria-hidden="true" />
        <div className="flex items-center gap-gutter-sm">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-label-md font-semibold text-on-primary-container" aria-hidden="true">
            {CURRENT_USER.initials}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-label-md font-medium text-on-background">{CURRENT_USER.name}</p>
            <p className="text-label-sm text-on-surface-variant">{CURRENT_USER.role}</p>
          </div>
        </div>
      </div>
      <span className="sr-only">Current module: {moduleLabel}</span>
    </header>
  )
}
