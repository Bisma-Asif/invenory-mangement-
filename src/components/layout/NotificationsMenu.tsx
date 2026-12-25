import { Bell, AlertTriangle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useDashboard } from '../../hooks/useDashboard'
import { DEFAULT_DATE_RANGE } from '../../constants/dateRanges'

export function NotificationsMenu() {
  const [open, setOpen] = useState(false)
  const [read, setRead] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { data } = useDashboard(DEFAULT_DATE_RANGE)

  const alerts = data?.lowStockAlerts ?? []
  const count = read ? 0 : alerts.length

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Notifications${count ? `, ${count} unread` : ''}`}
        className="relative rounded-md p-2 text-on-surface-variant hover:bg-surface-subtle"
      >
        <Bell size={18} />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-on-danger">
            {count}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-md border border-outline-variant bg-surface shadow-md">
          <div className="flex items-center justify-between border-b border-outline-variant px-gutter-md py-gutter-sm">
            <p className="text-headline-sm font-semibold">Notifications</p>
            <button type="button" onClick={() => setRead(true)} className="text-label-md text-primary hover:underline" disabled={read || alerts.length === 0}>
              Mark all read
            </button>
          </div>
          <ul className="max-h-72 overflow-y-auto">
            {alerts.length === 0 && <li className="px-gutter-md py-gutter-md text-body-md text-on-surface-variant">No new notifications.</li>}
            {alerts.map((alert) => (
              <li key={alert.id} className="flex gap-gutter-sm px-gutter-md py-gutter-sm hover:bg-surface-subtle">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
                <div>
                  <p className="text-body-md text-on-background">Low stock: {alert.name}</p>
                  <p className="text-label-sm text-on-surface-variant">
                    {alert.sku} · {alert.unitsLeft} left
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
