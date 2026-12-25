import type { InvoiceStatus, PurchaseStatus } from '../../types/dashboard'

type Status = InvoiceStatus | PurchaseStatus

const STATUS_CLASSES: Record<Status, string> = {
  Paid: 'bg-success-container text-on-success-container',
  Received: 'bg-success-container text-on-success-container',
  Partial: 'bg-warning-container text-on-warning-container',
  'In Transit': 'bg-info-container text-on-info-container',
  Unpaid: 'bg-danger-container text-on-danger-container',
  Ordered: 'bg-surface-subtle text-on-surface-subtle',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex rounded-sm px-2 py-0.5 text-label-sm font-medium ${STATUS_CLASSES[status]}`}>
      {status}
    </span>
  )
}
