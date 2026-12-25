import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { DashboardPage } from './DashboardPage'

function renderDashboard() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('DashboardPage', () => {
  it('shows a loading state then the KPI cards from mock data', async () => {
    renderDashboard()
    expect(screen.getByText('Loading dashboard')).toBeInTheDocument()

    const kpis = await screen.findByRole('region', { name: 'Key performance indicators' })
    expect(within(kpis).getByText('1,284')).toBeInTheDocument()
    expect(within(kpis).getByText('Rs. 4,820,500')).toBeInTheDocument()
    expect(within(kpis).getByText('14 Items')).toBeInTheDocument()
  })

  it('updates the figures when a different date range is chosen', async () => {
    renderDashboard()
    await screen.findByRole('region', { name: 'Key performance indicators' })

    fireEvent.click(screen.getByRole('button', { name: 'Today' }))
    await waitFor(() => expect(screen.getByRole('button', { name: 'Today' })).toHaveAttribute('aria-pressed', 'true'))
    await waitFor(() => expect(screen.getByText('Rs. 113,800')).toBeInTheDocument())
  })

  it('lists recent invoices and purchases', async () => {
    renderDashboard()
    expect(await screen.findByText('INV-2026-0842')).toBeInTheDocument()
    expect(screen.getByText('PO-2026-0317')).toBeInTheDocument()
  })

  it('exports the KPI summary as a CSV download', async () => {
    renderDashboard()
    await screen.findByRole('region', { name: 'Key performance indicators' })
    const createObjectURL = URL.createObjectURL
    const revokeObjectURL = URL.revokeObjectURL
    URL.createObjectURL = () => 'blob:test'
    URL.revokeObjectURL = () => {}
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

    fireEvent.click(screen.getByRole('button', { name: /export summary/i }))
    expect(clickSpy).toHaveBeenCalledTimes(1)

    clickSpy.mockRestore()
    URL.createObjectURL = createObjectURL
    URL.revokeObjectURL = revokeObjectURL
  })
})
