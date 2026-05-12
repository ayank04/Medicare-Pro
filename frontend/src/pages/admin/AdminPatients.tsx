// FILE: src/pages/admin/AdminPatients.tsx
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { Modal } from '../../components/Modal'
import { StatusPill } from '../../components/StatusPill'
import { getAllPatients, getAllAppointments, getAllBills } from '../../api'
import type { Patient, Appointment, Bill } from '../../types'
import { User, Phone, MapPin, Calendar, CreditCard, ArrowLeft } from 'lucide-react'

export const AdminPatients = () => {
  const navigate = useNavigate()
  const [patients, setPatients] = useState<Patient[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getAllPatients(), getAllAppointments(), getAllBills()])
      .then(([p, a, b]) => {
        setPatients(p)
        setAppointments(a)
        setBills(b)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <SkeletonCard height="h-64" />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Patient Database</h2>

      <GlassCard noHover className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Name</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Contact</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Last Visit</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {patients.map((p) => {
                const lastApp = appointments.filter(a => a.patient_id === p.patient_id).sort((a,b) => b.appointment_date.localeCompare(a.appointment_date))[0]
                return (
                  <tr key={p.patient_id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => navigate(`/admin/patients/${p.patient_id}`)}
                        className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline text-left"
                      >
                        {p.name}
                      </button>
                      <p className="text-xs text-slate-500">{p.age}y · {p.gender}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{p.phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {lastApp ? lastApp.appointment_date : 'No visits'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => navigate(`/admin/patients/${p.patient_id}`)}
                        className="text-xs font-bold text-slate-400 hover:text-blue-600 uppercase tracking-tighter"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  )
}
