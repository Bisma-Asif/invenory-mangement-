import { AlertTriangle, Boxes, CalendarCheck, Coins, TrendingUp, Warehouse } from 'lucide-react'
import { KpiCard } from '../../components/common/KpiCard'
import type { KpiSummary } from '../../types/dashboard'
import { formatCurrency, formatNumber, formatPercent } from '../../utils/format'

export function DashboardKpis({ kpis }: { kpis: KpiSummary }) {
  const revenueDelta = ((kpis.monthlyRevenue - kpis.previousMonthRevenue) / kpis.previousMonthRevenue) * 100

  return (
    <section aria-label="Key performance indicators" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
      <KpiCard
        label="Total Products"
        value={formatNumber(kpis.totalProducts)}
        caption={`Across ${kpis.activeCategories} active product categories`}
        icon={<Boxes size={18} />}
      />
      <KpiCard
        label="Total Inventory Value"
        value={formatCurrency(kpis.totalInventoryValue)}
        caption="Valued at weighted purchase cost"
        icon={<Warehouse size={18} />}
      />
      <KpiCard
        label="Today's Sales"
        value={formatCurrency(kpis.todaysSales)}
        caption={`${kpis.todaysInvoiceCount} completed invoices since 09:00 AM`}
        icon={<CalendarCheck size={18} />}
        iconClassName="bg-success-container text-success"
      />
      <KpiCard
        label="Monthly Revenue"
        value={formatCurrency(kpis.monthlyRevenue)}
        caption={`Vs. ${formatCurrency(kpis.previousMonthRevenue)} last month`}
        icon={<Coins size={18} />}
        delta={{ text: `${revenueDelta >= 0 ? '+' : ''}${formatPercent(revenueDelta)}`, tone: revenueDelta >= 0 ? 'positive' : 'negative' }}
      />
      <KpiCard
        label="Monthly Gross Profit"
        value={formatCurrency(kpis.monthlyGrossProfit)}
        caption="Net of COGS and supplier discounts"
        icon={<TrendingUp size={18} />}
        iconClassName="bg-success-container text-success"
        delta={{ text: `${formatPercent(kpis.grossMarginPct)} margin`, tone: 'positive' }}
      />
      <KpiCard
        label="Low Stock Products"
        value={`${kpis.lowStockCount} Items`}
        caption="Below minimum reorder threshold"
        icon={<AlertTriangle size={18} />}
        iconClassName="bg-warning-container text-warning"
        delta={{ text: `${kpis.criticalStockCount} Critical`, tone: 'negative' }}
      />
    </section>
  )
}
