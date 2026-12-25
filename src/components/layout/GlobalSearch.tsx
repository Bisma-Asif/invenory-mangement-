import { Search } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DASHBOARD_NAV, NAV_SECTIONS } from '../../constants/navigation'

const ALL_MODULES = [DASHBOARD_NAV, ...NAV_SECTIONS.flatMap((s) => s.items)]

export function GlobalSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return ALL_MODULES.filter((m) => m.label.toLowerCase().includes(term)).slice(0, 6)
  }, [query])

  const go = (path: string) => {
    setQuery('')
    setOpen(false)
    navigate(path)
    inputRef.current?.blur()
  }

  const showList = open && results.length > 0

  return (
    <div className="relative w-full max-w-md">
      <label htmlFor="global-search" className="sr-only">Search modules</label>
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden="true" />
      <input
        ref={inputRef}
        id="global-search"
        type="search"
        role="combobox"
        aria-expanded={showList}
        aria-controls="global-search-results"
        aria-autocomplete="list"
        value={query}
        placeholder="Search modules..."
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setActiveIndex(0)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (!showList) return
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActiveIndex((i) => (i + 1) % results.length)
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActiveIndex((i) => (i - 1 + results.length) % results.length)
          } else if (e.key === 'Enter') {
            e.preventDefault()
            go(results[activeIndex].path)
          } else if (e.key === 'Escape') {
            setOpen(false)
          }
        }}
        className="w-full rounded-md border border-outline bg-surface py-2 pl-9 pr-3 text-body-md text-on-background placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {showList && (
        <ul id="global-search-results" role="listbox" className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-outline-variant bg-surface shadow-md">
          {results.map((item, index) => (
            <li
              key={item.path}
              role="option"
              aria-selected={index === activeIndex}
              onMouseDown={(e) => {
                e.preventDefault()
                go(item.path)
              }}
              className={`cursor-pointer px-gutter-md py-2 text-body-md ${index === activeIndex ? 'bg-primary-container text-on-primary-container' : 'text-on-background hover:bg-surface-subtle'}`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
