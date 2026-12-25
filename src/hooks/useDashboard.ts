import { useQuery } from '@tanstack/react-query'
import { fetchDashboard } from '../services/dashboardService'
import type { DateRangeKey } from '../types/dashboard'

export function useDashboard(range: DateRangeKey) {
  return useQuery({
    queryKey: ['dashboard', range],
    queryFn: () => fetchDashboard(range),
    staleTime: 60_000,
  })
}
