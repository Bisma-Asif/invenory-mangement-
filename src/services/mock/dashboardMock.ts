import type { DashboardData, DateRangeKey } from '../../types/dashboard'

// Demo data taken from the Stitch dashboard. Replace with API responses later.
const RANGE_SCALE: Record<DateRangeKey, number> = {
  today: 0.04,
  last7: 0.25,
  thisMonth: 1,
  lastMonth: 0.92,
  thisYear: 6.8,
  custom: 1,
}

const BASE: DashboardData = {
  kpis: {
    totalProducts: 1284,
    activeCategories: 18,
    totalInventoryValue: 4820500,
    todaysSales: 125000,
    todaysInvoiceCount: 42,
    monthlyRevenue: 2845000,
    previousMonthRevenue: 2531000,
    monthlyGrossProfit: 618400,
    grossMarginPct: 21.7,
    lowStockCount: 14,
    criticalStockCount: 3,
  },
  revenueTrend: [
    { date: '01 Dec', amount: 52000 },
    { date: '05 Dec', amount: 89000 },
    { date: '09 Dec', amount: 78000 },
    { date: '13 Dec', amount: 112000 },
    { date: '17 Dec', amount: 106000 },
    { date: '21 Dec', amount: 142000 },
    { date: '23 Dec', amount: 132000 },
    { date: '25 Dec', amount: 168400 },
  ],
  monthlyComparison: [
    { month: 'Jul', current: 2200000, previous: 1650000 },
    { month: 'Aug', current: 2400000, previous: 1900000 },
    { month: 'Sep', current: 2500000, previous: 1850000 },
    { month: 'Oct', current: 2600000, previous: 1800000 },
    { month: 'Nov', current: 2850000, previous: 2000000 },
    { month: 'Dec', current: 3100000, previous: 2100000 },
  ],
  categoryShare: [
    { name: 'Groceries', amount: 1190000, share: 42 },
    { name: 'Dairy', amount: 682000, share: 24 },
    { name: 'Electronics', amount: 569000, share: 20 },
    { name: 'Beverages', amount: 398000, share: 14 },
  ],
  topSelling: [
    { id: 'p1', name: 'Tapal Danedar 900g', sku: 'SKU-1042', unitsSold: 312, revenue: 452400, imageUrl: '/product-images/tea.png' },
    { id: 'p2', name: 'Dalda Cooking Oil 5L', sku: 'SKU-2031', unitsSold: 184, revenue: 515200, imageUrl: '/product-images/oil.png' },
    { id: 'p3', name: 'Guard Basmati Rice 5kg', sku: 'SKU-2208', unitsSold: 210, revenue: 388500, imageUrl: '/product-images/rice.png' },
    { id: 'p4', name: 'Olpers Milk 1L (Carton)', sku: 'SKU-3301', unitsSold: 145, revenue: 495900, imageUrl: null },
  ],
  lowStockAlerts: [
    { id: 'l1', name: 'TP-Link Archer AX10', sku: 'SKU-4012', unitsLeft: 2 },
    { id: 'l2', name: 'Tapal Danedar 900g', sku: 'SKU-1042', unitsLeft: 4 },
    { id: 'l3', name: 'Sony WH-CH520', sku: 'SKU-3089', unitsLeft: 5 },
  ],
  recentInvoices: [
    { id: 'INV-2026-0842', customer: 'Madina Super Mart', status: 'Paid', amount: 48500 },
    { id: 'INV-2026-0841', customer: 'Walk-in Customer (POS)', status: 'Paid', amount: 12450 },
    { id: 'INV-2026-0840', customer: 'Lahore Grocers Pvt', status: 'Partial', amount: 125000 },
  ],
  recentPurchases: [
    { id: 'PO-2026-0318', supplier: 'Unilever Distributors', status: 'Received', total: 340000 },
    { id: 'PO-2026-0317', supplier: 'Engro Foods Supply', status: 'In Transit', total: 195000 },
    { id: 'PO-2026-0316', supplier: 'Hafeez Tech Imports', status: 'Received', total: 210500 },
  ],
  stockTurnover: 4.6,
  receivablesCollectedPct: 94.2,
}

export function getMockDashboard(range: DateRangeKey): DashboardData {
  const scale = RANGE_SCALE[range]
  const k = BASE.kpis
  return {
    ...BASE,
    kpis: {
      ...k,
      
      monthlyRevenue: Math.round(k.monthlyRevenue * scale),
      previousMonthRevenue: Math.round(k.previousMonthRevenue * scale),
      monthlyGrossProfit: Math.round(k.monthlyGrossProfit * scale),
    },
    topSelling: BASE.topSelling.map((p) => ({
      ...p,
      unitsSold: Math.round(p.unitsSold * scale),
      revenue: Math.round(p.revenue * scale),
    })),
  }
}
