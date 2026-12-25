import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { CategoryShare } from '../../types/dashboard'
import { formatCurrency } from '../../utils/format'

const COLORS = ['#2563EB', '#16A34A', '#027DBC', '#D97706']

export function CategoryShareChart({ data }: { data: CategoryShare[] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Bar isAnimationActive={false} dataKey="amount" name="Revenue" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
