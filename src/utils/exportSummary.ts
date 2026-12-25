import type { KpiSummary } from '../types/dashboard'

export function downloadKpiSummaryCsv(kpis: KpiSummary, rangeLabel: string) {
  const rows: [string, string | number][] = [
    ['Range', rangeLabel],
    ['Total Products', kpis.totalProducts],
    ['Total Inventory Value', kpis.totalInventoryValue],
    ["Today's Sales", kpis.todaysSales],
    ['Monthly Revenue', kpis.monthlyRevenue],
    ['Previous Month Revenue', kpis.previousMonthRevenue],
    ['Monthly Gross Profit', kpis.monthlyGrossProfit],
    ['Low Stock Products', kpis.lowStockCount],
  ]
  const csv = ['Metric,Value', ...rows.map(([k, v]) => `"${k}","${v}"`)].join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'dashboard-summary.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
