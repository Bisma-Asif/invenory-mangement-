import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  breadcrumbs: string[]
  actions?: ReactNode
}

export function PageHeader({ title, breadcrumbs, actions }: PageHeaderProps) {
  return (
    <div className="mb-gutter-lg flex flex-wrap items-end justify-between gap-gutter-md">
      <div>
        <nav aria-label="Breadcrumb" className="text-label-md text-on-surface-variant">
          <ol className="flex items-center gap-1">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb} className="flex items-center gap-1">
                {index > 0 && <span aria-hidden="true">/</span>}
                <span className={index === breadcrumbs.length - 1 ? 'text-on-background' : ''}>{crumb}</span>
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-1 text-headline-lg font-semibold text-on-background">{title}</h1>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-gutter-sm">{actions}</div>}
    </div>
  )
}
