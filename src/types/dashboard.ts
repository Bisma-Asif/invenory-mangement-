export type DateRangeKey = 'today' | 'last7' | 'thisMonth' | 'lastMonth' | 'thisYear' | 'custom'

export type InvoiceStatus = 'Paid' | 'Partial' | 'Unpaid'
export type PurchaseStatus = 'Received' | 'In Transit' | 'Ordered'

export interface KpiSummary {
  totalProducts: number
  activeCategories: number
  totalInventoryValue: number
  todaysSales: number
  todaysInvoiceCount: number
  monthlyRevenue: number
  previousMonthRevenue: number
  monthlyGrossProfit: number
  grossMarginPct: number
  lowStockCount: number
  criticalStockCount: number
}

export interface RevenuePoint {
  date: string
  amount: number
}

export interface MonthlyComparisonPoint {
  month: string
  current: number
  previous: number
}

export interface CategoryShare {
  name: string
  amount: number
  share: number
}

export interface TopSellingProduct {
  id: string
  name: string
  sku: string
  unitsSold: number
  revenue: number
  imageUrl: string | null
}

export interface LowStockAlert {
  id: string
  name: string
  sku: string
  unitsLeft: number
}

export interface RecentInvoice {
  id: string
  customer: string
  status: InvoiceStatus
  amount: number
}

export interface RecentPurchase {
  id: string
  supplier: string
  status: PurchaseStatus
  total: number
}

export interface DashboardData {
  kpis: KpiSummary
  revenueTrend: RevenuePoint[]
  monthlyComparison: MonthlyComparisonPoint[]
  categoryShare: CategoryShare[]
  topSelling: TopSellingProduct[]
  lowStockAlerts: LowStockAlert[]
  recentInvoices: RecentInvoice[]
  recentPurchases: RecentPurchase[]
  stockTurnover: number
  receivablesCollectedPct: number
}
