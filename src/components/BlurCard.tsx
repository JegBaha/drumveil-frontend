import type { ReactNode } from 'react'

interface BlurCardProps {
  children: ReactNode
  className?: string
}

export default function BlurCard({ children, className = '' }: BlurCardProps) {
  return (
    <div
      className={`backdrop-blur-md bg-dark-card/80 rounded-2xl p-5 border border-neon-red-border box-glow-red ${className}`}
    >
      {children}
    </div>
  )
}
