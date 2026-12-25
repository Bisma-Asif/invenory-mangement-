import { apiClient } from '../lib/apiClient'
import type { DashboardData, DateRangeKey } from '../types/dashboard'
import { getMockDashboard } from './mock/dashboardMock'

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false'

export async function fetchDashboard(range: DateRangeKey): Promise<DashboardData> {
  if (USE_MOCKS) {
    await new Promise((resolve) => setTimeout(resolve, 250))
    return getMockDashboard(range)
  }
  const { data } = await apiClient.get<DashboardData>('/dashboard', { params: { range } })
  return data
}
