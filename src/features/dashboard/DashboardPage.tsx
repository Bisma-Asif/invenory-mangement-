import { Download, Store } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/common/PageHeader'
import { SegmentedControl } from '../../components/common/SegmentedControl'
import { CategoryShareChart } from '../../components/charts/CategoryShareChart'
import { MonthlyComparisonChart } from '../../components/charts/MonthlyComparisonChart'
import { RevenueTrendChart } from '../../components/charts/RevenueTrendChart'
import { DATE_RANGE_OPTIONS, DEFAULT_DATE_RANGE } from '../../constants/dateRanges'
import { useDashboard } from '../../hooks/useDashboard'
import type { DateRangeKey } from '../../types/dashboard'
import { downloadKpiSummaryCsv } from '../../utils/exportSummary'
import { DashboardKpis } from './DashboardKpis'
import { LowStockPanel, RecentInvoicesTable, RecentPurchasesTable, TopSellingPanel } from './DashboardPanels'

export function DashboardPage() {
  const [range, setRange] = useState<DateRangeKey>(DEFAULT_DATE_RANGE)
  const { data, isLoading, isError, refetch, isFetching } = useDashboard(range)
  const rangeLabel = DATE_RANGE_OPTIONS.find((o) => o.value === range)?.label ?? range

  return (
    <>
      <PageHeader
        title="Business Overview"
        breadcrumbs={['HisabPro', 'Dashboard']}
        actions={
          <>
            <Button
              icon={<Download size={16} />}
              disabled={!data}
              onClick={() => data && downloadKpiSummaryCsv(data.kpis, rangeLabel)}
            >
              Export Summary
            </Button>
            <Link to="/pos" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-label-md font-medium text-on-primary hover:bg-primary-hover">
              <Store size={16} aria-hidden="true" />
              Open POS
            </Link>
          </>
        }
      />

      <div className="mb-gutter-lg">
        <SegmentedControl options={DATE_RANGE_OPTIONS} value={range} onChange={setRange} ariaLabel="Date range" />
      </div>

      {isError && (
        <Card className="mb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm border-danger p-gutter-lg">
          <p className="text-body-md text-on-danger-container">Could not load dashboard data.</p>
          <Button onClick={() => refetch()}>Try again</Button>
        </Card>
      )}

      {isLoading && <DashboardSkeleton />}

      {data && (
        <div className={`space-y-gutter-lg transition-opacity ${isFetching ? 'opacity-70' : ''}`} aria-busy={isFetching}>
          <DashboardKpis kpis={data.kpis} />

          <div className="grid grid-cols-1 gap-gutter-md xl:grid-cols-2">
            <Card as="section" className="p-gutter-lg">
              <h2 className="text-headline-sm font-semibold">Sales Revenue Trend</h2>
              <p className="mb-gutter-md text-label-md text-on-surface-variant">Daily revenue performance (PKR)</p>
              <RevenueTrendChart data={data.revenueTrend} />
            </Card>
            <Card as="section" className="p-gutter-lg">
              <h2 className="text-headline-sm font-semibold">Monthly Sales Comparison</h2>
              <p className="mb-gutter-md text-label-md text-on-surface-variant">Current vs. previous year</p>
              <MonthlyComparisonChart data={data.monthlyComparison} />
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-3">
            <Card as="section" className="p-gutter-lg lg:col-span-1">
              <h2 className="text-headline-sm font-semibold">Category Sales Distribution</h2>
              <p className="mb-gutter-md text-label-md text-on-surface-variant">Share of revenue by category</p>
              <CategoryShareChart data={data.categoryShare} />
              <ul className="mt-gutter-md grid grid-cols-2 gap-gutter-sm text-label-md">
                {data.categoryShare.map((c) => (
                  <li key={c.name} className="flex justify-between rounded-md bg-surface-subtle px-gutter-sm py-1.5">
                    <span>{c.name} ({c.share}%)</span>
                    <span className="font-medium">Rs. {Math.round(c.amount / 1000)}k</span>
                  </li>
                ))}
              </ul>
            </Card>
            <TopSellingPanel products={data.topSelling} />
            <LowStockPanel alerts={data.lowStockAlerts} totalCount={data.kpis.lowStockCount} />
          </div>

          <div className="grid grid-cols-1 gap-gutter-md xl:grid-cols-2">
            <RecentInvoicesTable invoices={data.recentInvoices} />
            <RecentPurchasesTable purchases={data.recentPurchases} />
          </div>
        </div>
      )}
    </>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-gutter-lg" role="status" aria-live="polite">
      <span className="sr-only">Loading dashboard</span>
      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-lg bg-surface-muted" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-lg bg-surface-muted" />
    </div>
  )
}
