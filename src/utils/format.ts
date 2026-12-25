const PKR_LOCALE = 'en-PK'

export function formatCurrency(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString(PKR_LOCALE)}`
}

export function formatCompactCurrency(amount: number): string {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `${Math.round(amount / 1_000)}k`
  return String(amount)
}

export function formatNumber(value: number): string {
  return value.toLocaleString(PKR_LOCALE)
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`
}
