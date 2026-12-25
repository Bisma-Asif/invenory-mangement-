import type { ReactNode } from 'react'
import { Card } from './Card'

interface KpiCardProps {
  label: string
  value: string
  caption: string
  icon: ReactNode
  iconClassName?: string
  delta?: { text: string; tone: 'positive' | 'negative' | 'neutral' }
}

const DELTA_CLASSES = {
  positive: 'bg-success-container text-on-success-container',
  negative: 'bg-danger-container text-on-danger-container',
  neutral: 'bg-surface-subtle text-on-surface-subtle',
}

export function KpiCard({ label, value, caption, icon, iconClassName = 'bg-primary-container text-primary', delta }: KpiCardProps) {
  return (
    <Card className="p-gutter-lg">
      <div className="flex items-start justify-between">
        <p className="text-body-md text-on-surface-variant">{label}</p>
        <span className={`flex h-9 w-9 items-center justify-center rounded-md ${iconClassName}`} aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="mt-gutter-md flex flex-wrap items-baseline gap-gutter-sm">
        <p className="text-headline-lg font-semibold text-on-background">{value}</p>
        {delta && (
          <span className={`rounded-sm px-2 py-0.5 text-label-sm font-medium ${DELTA_CLASSES[delta.tone]}`}>{delta.text}</span>
        )}
      </div>
      <p className="mt-gutter-sm text-label-md text-on-surface-variant">{caption}</p>
    </Card>
  )
}
