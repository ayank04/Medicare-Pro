// FILE: src/components/StatusPill.tsx
import React from 'react'
import { clsx } from 'clsx'

export const StatusPill = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    Scheduled: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    Completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    Cancelled: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    Paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  }

  return (
    <span className={clsx("text-xs font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap", styles[status] || "bg-slate-100 text-slate-800")}>
      {status}
    </span>
  )
}
