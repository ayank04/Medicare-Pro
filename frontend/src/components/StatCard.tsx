// FILE: src/components/StatCard.tsx
import React from 'react'
import { LucideIcon } from 'lucide-react'
import BentoCard from './BentoCard'
import { clsx } from 'clsx'

interface Props {
  label: string
  value: number | string
  icon: LucideIcon
  colorClass: string
}

const StatCard: React.FC<Props> = ({ label, value, icon: Icon, colorClass }) => {
  return (
    <BentoCard className="h-32 flex items-center gap-5">
      <div className={clsx("p-4 rounded-xl bg-opacity-10", colorClass.replace('text-', 'bg-'))}>
        <Icon className={colorClass} size={28} />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400 mb-1">{label}</p>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      </div>
    </BentoCard>
  )
}

export default StatCard
