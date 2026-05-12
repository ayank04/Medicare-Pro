// FILE: src/pages/admin/AdminDashboard.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getAllPatients, getAllDoctors, getAllAppointments, getAllBills } from '../../api'
import type { Appointment, Bill } from '../../types'
import { TrendingUp, Users, Calendar, AlertCircle, Clock, CheckCircle } from 'lucide-react'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } }
}

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    revenue: 0,
    pendingBills: 0
  })
  const [recentApps, setRecentApps] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getAllPatients(),
      getAllDoctors(),
      getAllAppointments(),
      getAllBills()
    ]).then(([patients, doctors, apps, bills]) => {
      const totalRev = bills.filter(b => b.payment_status === 'Paid').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)
      const pendingCount = bills.filter(b => b.payment_status === 'Pending').length
      
      setStats({
        patients: patients.length,
        doctors: doctors.length,
        appointments: apps.length,
        revenue: totalRev,
        pendingBills: pendingCount
      })
      
      setRecentApps(apps.slice(0, 5).reverse())
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-4 gap-4"><SkeletonCard height="h-32" count={4} /></div>

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Admin Command Center</h2>
        <div className="text-sm font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          System Live
        </div>
      </div>

      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={item}>
          <GlassCard noHover className="border-l-4 border-l-blue-500">
            <div className="flex items-center gap-3 text-blue-500 mb-2">
              <Users size={18}/> <span className="text-xs font-bold uppercase tracking-widest">Patients</span>
            </div>
            <span className="text-4xl font-bold text-slate-800 dark:text-white">{stats.patients}</span>
          </GlassCard>
        </motion.div>
        <motion.div variants={item}>
          <GlassCard noHover className="border-l-4 border-l-violet-500">
            <div className="flex items-center gap-3 text-violet-500 mb-2">
              <TrendingUp size={18}/> <span className="text-xs font-bold uppercase tracking-widest">Revenue</span>
            </div>
            <span className="text-3xl font-bold text-slate-800 dark:text-white">₹{stats.revenue.toLocaleString('en-IN')}</span>
          </GlassCard>
        </motion.div>
        <motion.div variants={item}>
          <GlassCard noHover className="border-l-4 border-l-amber-500">
            <div className="flex items-center gap-3 text-amber-500 mb-2">
              <Clock size={18}/> <span className="text-xs font-bold uppercase tracking-widest">Appointments</span>
            </div>
            <span className="text-4xl font-bold text-slate-800 dark:text-white">{stats.appointments}</span>
          </GlassCard>
        </motion.div>
        <motion.div variants={item}>
          <GlassCard noHover className="border-l-4 border-l-rose-500">
            <div className="flex items-center gap-3 text-rose-500 mb-2">
              <AlertCircle size={18}/> <span className="text-xs font-bold uppercase tracking-widest">Pending Bills</span>
            </div>
            <span className="text-4xl font-bold text-slate-800 dark:text-white">{stats.pendingBills}</span>
          </GlassCard>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <GlassCard noHover className="lg:col-span-2">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Calendar size={20} className="text-blue-500"/> Recent Activity
          </h3>
          <div className="space-y-4">
            {recentApps.map(app => (
              <div key={app.appointment_id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs font-bold">
                    {app.patient_name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{app.patient_name}</p>
                    <p className="text-xs text-slate-500">Booked with {app.doctor_name}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{app.appointment_date}</span>
                  <StatusPill status={app.status} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Stats */}
        <div className="space-y-6">
          <GlassCard noHover className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
            <h4 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-4">Operations Tip</h4>
            <p className="text-sm leading-relaxed mb-4">
              You have <strong>{stats.pendingBills}</strong> pending invoices. Use the billing portal to send reminders and maintain healthy cash flow.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full">
              <CheckCircle size={14}/> Optimization Ready
            </div>
          </GlassCard>

          <GlassCard noHover>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Engagement</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-slate-500">Completed Rate</span>
                <span className="text-sm font-bold text-emerald-500">84%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[84%] h-full bg-emerald-500"></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-slate-500">Patient Satisfaction</span>
                <span className="text-sm font-bold text-blue-500">4.9/5</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[98%] h-full bg-blue-500"></div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  )
}
