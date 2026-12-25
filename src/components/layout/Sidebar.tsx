import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { DASHBOARD_NAV, NAV_SECTIONS } from '../../constants/navigation'
import { NavIcon } from './NavIcon'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-gutter-sm rounded-md px-gutter-sm py-2 text-body-md transition-colors ${
    isActive ? 'bg-primary-container font-medium text-on-primary-container' : 'text-on-surface-subtle hover:bg-surface-subtle'
  }`

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        id="app-sidebar"
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-sidebar flex-col border-r border-outline-variant bg-surface transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-topbar items-center justify-between border-b border-outline-variant px-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-on-primary font-semibold">H</span>
            <div className="leading-tight">
              <p className="text-headline-sm font-semibold text-on-background">HisabPro</p>
              <p className="text-label-sm text-on-surface-variant">Al-Noor Traders</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-on-surface-variant hover:bg-surface-subtle lg:hidden" aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-gutter-md py-gutter-md">
          <NavLink to={DASHBOARD_NAV.path} end className={linkClasses} onClick={onClose}>
            <NavIcon name={DASHBOARD_NAV.icon} />
            {DASHBOARD_NAV.label}
          </NavLink>

          {NAV_SECTIONS.map((section) => (
            <div key={section.title} className="mt-gutter-lg">
              <p className="mb-gutter-xs px-gutter-sm text-label-sm uppercase tracking-wide text-on-surface-variant">{section.title}</p>
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.path}>
                    <NavLink to={item.path} className={linkClasses} onClick={onClose}>
                      <NavIcon name={item.icon} />
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-outline-variant px-gutter-lg py-gutter-md text-label-sm text-on-surface-variant">
          Branch: Gulberg III
        </div>
      </aside>
    </>
  )
}
