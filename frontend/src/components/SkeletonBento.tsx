// FILE: src/components/SkeletonBento.tsx
import React from 'react'
import { clsx } from 'clsx'

interface Props {
  type: 'stat' | 'chart' | 'table'
  colSpan?: 1 | 2 | 3
}

const SkeletonBento: React.FC<Props> = ({ type, colSpan = 1 }) => {
  const heightClass = {
    stat: 'h-32',
    chart: 'h-64',
    table: 'h-80'
  }[type]

  const spanClass = {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3'
  }[colSpan]

  return (
    <div className={clsx(
      "animate-pulse bg-white/40 dark:bg-slate-800/40 rounded-2xl",
      heightClass,
      spanClass
    )} />
  )
}

export default SkeletonBento
