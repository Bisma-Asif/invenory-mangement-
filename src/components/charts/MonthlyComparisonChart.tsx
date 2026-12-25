import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MonthlyComparisonPoint } from '../../types/dashboard'
import { formatCompactCurrency, formatCurrency } from '../../utils/format'

export function MonthlyComparisonChart({ data }: { data: MonthlyComparisonPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 0 }} barGap={4}>
        <CartesianGrid stroke="#E2E8F0" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(v: number) => formatCompactCurrency(v)} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} width={56} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        <Bar isAnimationActive={false} dataKey="current" name="2026" fill="#2563EB" radius={[4, 4, 0, 0]} />
        <Bar isAnimationActive={false} dataKey="previous" name="2025" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
