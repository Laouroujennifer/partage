import React from 'react'
interface CardProps {
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}
export function Card({
  children,
  className = '',
  noPadding = false,
}: CardProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 ${className}`}
    >
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </div>
  )
}
