import { describe, expect, it } from 'vitest'
import { DASHBOARD_NAV, NAV_SECTIONS } from './navigation'

describe('navigation constants', () => {
  const items = NAV_SECTIONS.flatMap((s) => s.items)

  it('has unique paths for every module', () => {
    const paths = [DASHBOARD_NAV.path, ...items.map((i) => i.path)]
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('covers the design sections from the Stitch sidebar', () => {
    expect(NAV_SECTIONS.map((s) => s.title)).toEqual([
      'Catalog & Stock',
      'Procurement',
      'Commerce',
      'Finance & Intelligence',
      'Administration',
    ])
  })
})
