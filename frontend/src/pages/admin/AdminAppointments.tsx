// FILE: src/pages/admin/AdminAppointments.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getAllAppointments } from '../../api'
import type { Appointment } from '../../types'
import { Calendar, ArrowUpDown, Filter, Search, ArrowLeft } from 'lucide-react'

export const AdminAppointments = () => {
  const navigate = useNavigate()
  const [apps, setApps] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [filterStatus, setFilterStatus] = useState<string>('All')

  useEffect(() => {
    getAllAppointments()
      .then(setApps)
      .finally(() => setLoading(false))
  }, [])

  const sortedApps = [...apps]
    .filter(a => filterStatus === 'All' || a.status === filterStatus)
    .sort((a, b) => {
      const dateA = new Date(`${a.appointment_date} ${a.appointment_time}`).getTime()
      const dateB = new Date(`${b.appointment_date} ${b.appointment_time}`).getTime()
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
    })

  if (loading) return <SkeletonCard height="h-64" />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Hospital Schedule</h2>
        <div className="flex items-center gap-3">
          <select 
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold outline-none"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button 
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          >
            <ArrowUpDown size={14}/> {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
          </button>
        </div>
      </div>

      <GlassCard noHover className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Date & Time</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Patient</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Doctor</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {sortedApps.map((app) => (
                <tr key={app.appointment_id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{app.appointment_date}</p>
                    <p className="text-xs text-slate-500">{app.appointment_time}</p>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-slate-300">{app.patient_name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 flex items-center justify-center text-[10px] font-bold uppercase">{app.doctor_name[4]}</div>
                      {app.doctor_name}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <StatusPill status={app.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  )
}
