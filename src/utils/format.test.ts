import { describe, expect, it } from 'vitest'
import { formatCompactCurrency, formatCurrency, formatPercent } from './format'

describe('format utils', () => {
  it('formats PKR amounts with grouping', () => {
    expect(formatCurrency(4820500)).toBe('Rs. 4,820,500')
  })

  it('compacts large chart axis values', () => {
    expect(formatCompactCurrency(2500000)).toBe('2.5M')
    expect(formatCompactCurrency(168400)).toBe('168k')
  })

  it('formats percentages to one decimal by default', () => {
    expect(formatPercent(21.7)).toBe('21.7%')
  })
})
