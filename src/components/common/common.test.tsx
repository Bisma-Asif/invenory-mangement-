import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { KpiCard } from './KpiCard'
import { SegmentedControl } from './SegmentedControl'
import { StatusBadge } from './StatusBadge'

describe('KpiCard', () => {
  it('shows label, value, caption and delta', () => {
    render(<KpiCard label="Monthly Revenue" value="Rs. 2,845,000" caption="Vs. last month" icon={<span>i</span>} delta={{ text: '+12.4%', tone: 'positive' }} />)
    expect(screen.getByText('Monthly Revenue')).toBeInTheDocument()
    expect(screen.getByText('Rs. 2,845,000')).toBeInTheDocument()
    expect(screen.getByText('+12.4%')).toBeInTheDocument()
  })
})

describe('SegmentedControl', () => {
  it('marks the selected option and reports changes', () => {
    const onChange = vi.fn()
    function Harness() {
      const [value, setValue] = useState('a')
      return (
        <SegmentedControl
          ariaLabel="Range"
          options={[
            { value: 'a', label: 'Alpha' },
            { value: 'b', label: 'Beta' },
          ]}
          value={value}
          onChange={(v) => {
            onChange(v)
            setValue(v)
          }}
        />
      )
    }
    render(<Harness />)
    expect(screen.getByRole('button', { name: 'Alpha' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'Beta' }))
    expect(onChange).toHaveBeenCalledWith('b')
    expect(screen.getByRole('button', { name: 'Beta' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('Button', () => {
  it('defaults to type="button" so it never submits a form by accident', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
  })
})

describe('StatusBadge', () => {
  it('renders the status text', () => {
    render(<StatusBadge status="In Transit" />)
    expect(screen.getByText('In Transit')).toBeInTheDocument()
  })
})
