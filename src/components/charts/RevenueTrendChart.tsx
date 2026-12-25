import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { RevenuePoint } from '../../types/dashboard'
import { formatCompactCurrency, formatCurrency } from '../../utils/format'

export function RevenueTrendChart({ data }: { data: RevenuePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#E2E8F0" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(v: number) => formatCompactCurrency(v)} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} width={56} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Area isAnimationActive={false} type="monotone" dataKey="amount" name="Revenue" stroke="#2563EB" strokeWidth={2} fill="url(#revenueFill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
