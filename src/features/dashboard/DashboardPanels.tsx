import { Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/common/Card'
import { StatusBadge } from '../../components/common/StatusBadge'
import type { LowStockAlert, RecentInvoice, RecentPurchase, TopSellingProduct } from '../../types/dashboard'
import { formatCurrency } from '../../utils/format'

export function TopSellingPanel({ products }: { products: TopSellingProduct[] }) {
  return (
    <Card as="section" className="p-gutter-lg">
      <PanelHeader title="Top-Selling Products" action={{ label: 'View all', to: '/products' }} />
      <ul className="divide-y divide-outline-variant">
        {products.map((product) => (
          <li key={product.id} className="flex items-center gap-gutter-md py-gutter-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-outline-variant bg-surface-subtle">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <Package size={18} className="text-on-surface-variant" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-md font-medium text-on-background">{product.name}</p>
              <p className="text-label-md text-on-surface-variant">{product.unitsSold} units sold</p>
            </div>
            <p className="shrink-0 text-body-md font-medium text-on-background">{formatCurrency(product.revenue)}</p>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function LowStockPanel({ alerts, totalCount }: { alerts: LowStockAlert[]; totalCount: number }) {
  return (
    <Card as="section" className="p-gutter-lg">
      <PanelHeader title="Low-Stock Alerts" badge={String(totalCount)} action={{ label: 'View inventory', to: '/inventory' }} />
      <ul className="space-y-gutter-sm">
        {alerts.map((alert) => (
          <li key={alert.id} className="flex items-center justify-between gap-gutter-sm rounded-md border border-outline-variant p-gutter-sm">
            <div className="min-w-0">
              <p className="truncate text-body-md font-medium text-on-background">{alert.name}</p>
              <p className="font-mono text-label-sm text-on-surface-variant">{alert.sku}</p>
            </div>
            <span className="shrink-0 rounded-sm bg-danger-container px-2 py-0.5 text-label-sm font-medium text-on-danger-container">{alert.unitsLeft} left</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function RecentInvoicesTable({ invoices }: { invoices: RecentInvoice[] }) {
  return (
    <Card as="section" className="overflow-hidden">
      <div className="px-gutter-lg pt-gutter-lg">
        <PanelHeader title="Recent Transactions" action={{ label: 'All sales', to: '/sales' }} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-body-md">
          <caption className="sr-only">Recent sales invoices</caption>
          <thead className="bg-surface-subtle text-label-md text-on-surface-variant">
            <tr>
              <th scope="col" className="px-gutter-lg py-2 font-medium">Invoice</th>
              <th scope="col" className="px-gutter-md py-2 font-medium">Customer</th>
              <th scope="col" className="px-gutter-md py-2 font-medium">Status</th>
              <th scope="col" className="px-gutter-lg py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-surface-subtle">
                <td className="px-gutter-lg py-2.5 font-mono text-label-md text-primary">{invoice.id}</td>
                <td className="px-gutter-md py-2.5 text-on-background">{invoice.customer}</td>
                <td className="px-gutter-md py-2.5"><StatusBadge status={invoice.status} /></td>
                <td className="px-gutter-lg py-2.5 text-right font-medium">{formatCurrency(invoice.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export function RecentPurchasesTable({ purchases }: { purchases: RecentPurchase[] }) {
  return (
    <Card as="section" className="overflow-hidden">
      <div className="px-gutter-lg pt-gutter-lg">
        <PanelHeader title="Recent Purchases" action={{ label: 'All purchases', to: '/purchases' }} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-body-md">
          <caption className="sr-only">Recent purchase orders</caption>
          <thead className="bg-surface-subtle text-label-md text-on-surface-variant">
            <tr>
              <th scope="col" className="px-gutter-lg py-2 font-medium">PO #</th>
              <th scope="col" className="px-gutter-md py-2 font-medium">Supplier</th>
              <th scope="col" className="px-gutter-md py-2 font-medium">Status</th>
              <th scope="col" className="px-gutter-lg py-2 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {purchases.map((po) => (
              <tr key={po.id} className="hover:bg-surface-subtle">
                <td className="px-gutter-lg py-2.5 font-mono text-label-md text-primary">{po.id}</td>
                <td className="px-gutter-md py-2.5 text-on-background">{po.supplier}</td>
                <td className="px-gutter-md py-2.5"><StatusBadge status={po.status} /></td>
                <td className="px-gutter-lg py-2.5 text-right font-medium">{formatCurrency(po.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

interface PanelHeaderProps {
  title: string
  badge?: string
  action?: { label: string; to: string }
}

function PanelHeader({ title, badge, action }: PanelHeaderProps) {
  return (
    <div className="mb-gutter-md flex items-center justify-between gap-gutter-sm">
      <div className="flex items-center gap-gutter-sm">
        <h2 className="text-headline-sm font-semibold text-on-background">{title}</h2>
        {badge && <span className="rounded-sm bg-danger-container px-2 py-0.5 text-label-sm font-medium text-on-danger-container">{badge}</span>}
      </div>
      {action && (
        <Link to={action.to} className="text-label-md font-medium text-primary hover:underline">
          {action.label}
        </Link>
      )}
    </div>
  )
}
