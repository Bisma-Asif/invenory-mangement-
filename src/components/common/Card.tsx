import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article'
}

export function Card({ children, className = '', as: Tag = 'div' }: CardProps) {
  return (
    <Tag className={`rounded-lg border border-outline-variant bg-surface shadow-sm ${className}`}>
      {children}
    </Tag>
  )
}
