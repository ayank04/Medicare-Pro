// FILE: src/components/SkeletonCard.tsx
import React from 'react'

export const SkeletonCard = ({ height = 'h-32', count = 1 }: { height?: string, count?: number }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`animate-pulse bg-white/40 dark:bg-slate-700/40 rounded-2xl w-full ${height}`} />
      ))}
    </>
  )
}
