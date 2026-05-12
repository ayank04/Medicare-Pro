// FILE: src/pages/doctor/DoctorAppointments.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext, useNavigate } from 'react-router-dom'
import { Calendar, ArrowLeft } from 'lucide-react'
import { StatusPill } from '../../components/StatusPill'
import { SkeletonCard } from '../../components/SkeletonCard'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../../components/Toast'
import { Modal } from '../../components/Modal'
import { getAllAppointments, updateAppointmentStatus, createBill } from '../../api'
import type { Doctor, Appointment } from '../../types'
import { clsx } from 'clsx'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export const DoctorAppointments = () => {
  const doctor = useOutletContext<Doctor>()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterDate, setFilterDate] = useState('')
  const [loading, setLoading] = useState(true)
  const { toastMsg, toastType, visible, showToast } = useToast()
  
  const [billingModal, setBillingModal] = useState<{show: boolean, appId: number, patientId: number} | null>(null)
  const [billAmount, setBillAmount] = useState('')

  const loadData = () => {
    getAllAppointments()
      .then(apps => setAppointments(apps.filter(a => a.doctor_id === doctor.doctor_id).reverse()))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadData() }, [doctor.doctor_id])

  const handleStatus = async (id: number, status: string, patientId?: number) => {
    if (status === 'Completed' && patientId) {
      setBillingModal({ show: true, appId: id, patientId })
      return
    }

    try {
      await updateAppointmentStatus(id, status)
      showToast(`Marked as ${status.toLowerCase()}`, 'success')
      loadData()
    } catch {
      showToast('Failed to update status', 'error')
    }
  }

  const handleFinalizeCompletion = async () => {
    if (!billingModal || !billAmount) return
    
    try {
      // 1. Update status
      await updateAppointmentStatus(billingModal.appId, 'Completed')
      // 2. Create bill
      await createBill({
        patient_id: billingModal.patientId,
        appointment_id: billingModal.appId,
        amount: parseFloat(billAmount),
        payment_status: 'Pending'
      })
      
      showToast('Session completed and bill generated', 'success')
      setBillingModal(null)
      setBillAmount('')
      loadData()
    } catch {
      showToast('Failed to finalize session', 'error')
    }
  }

  if (loading) return <SkeletonCard height="h-64" />

  const filtered = appointments.filter(a => {
    if (filterStatus !== 'All' && a.status !== filterStatus) return false
    if (filterDate && a.appointment_date !== filterDate) return false
    return true
  })

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-6">
      <Toast message={toastMsg} type={toastType} visible={visible} />

      <button 
        onClick={() => navigate(`/doctor/${doctor.doctor_id}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-violet-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Overview
      </button>

      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">All Appointments</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-1 rounded-xl border border-white/40 dark:border-white/10 w-fit">
          {['All', 'Scheduled', 'Completed', 'Cancelled'].map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={clsx(
                "px-4 py-1.5 text-sm font-medium rounded-lg transition-all",
                filterStatus === s 
                  ? "bg-violet-600 text-white shadow-sm" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-white/5"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          type="date"
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          value={filterDate}
          onChange={e => setFilterDate(e.target.value)}
        />
      </div>

      <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="mx-auto text-slate-300 dark:text-slate-600 mb-3" size={48} />
            <p className="text-slate-500 dark:text-slate-400">No appointments found matching filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80 dark:bg-slate-800/80">
                <tr>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">#</th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Patient name</th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Date</th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Time</th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20 dark:divide-white/5">
                {filtered.map((app, i) => (
                  <tr key={app.appointment_id} className={clsx(
                    "transition-colors hover:bg-violet-50/30 dark:hover:bg-violet-900/10",
                    i % 2 === 0 ? "bg-white/30 dark:bg-slate-800/20" : ""
                  )}>
                    <td className="px-6 py-4 text-xs font-medium text-slate-400">{app.appointment_id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800 dark:text-slate-200">{app.patient_name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{app.appointment_date}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{app.appointment_time}</td>
                    <td className="px-6 py-4"><StatusPill status={app.status} /></td>
                    <td className="px-6 py-4 text-right">
                      {app.status === 'Scheduled' ? (
                        <div className="flex justify-end gap-2">
                          <motion.button 
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleStatus(app.appointment_id, 'Completed', app.patient_id)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                          >
                            Complete
                          </motion.button>
                          <motion.button 
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleStatus(app.appointment_id, 'Cancelled')}
                            className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                          >
                            Cancel
                          </motion.button>
                        </div>
                      ) : <span className="text-slate-300 dark:text-slate-700 text-sm">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal 
        isOpen={!!billingModal?.show} 
        onClose={() => setBillingModal(null)} 
        title="Finalize Session & Bill"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-sm">
            <p className="text-blue-700 dark:text-blue-300 font-medium">Please enter the consultation fee for this patient. This will be reflected in their portal immediately.</p>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Billing Amount (₹)</label>
            <input 
              type="number" 
              placeholder="e.g. 500"
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 px-4 py-3 text-lg font-black outline-none focus:ring-2 focus:ring-emerald-500"
              value={billAmount}
              onChange={e => setBillAmount(e.target.value)}
            />
            {billAmount && (
              <div className="mt-2 flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                <span>GST (18%): ₹{(Number(billAmount) * 0.18).toFixed(2)}</span>
                <span className="text-emerald-600">Total: ₹{(Number(billAmount) * 1.18).toFixed(2)}</span>
              </div>
            )}

          </div>

          <button 
            onClick={handleFinalizeCompletion}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
          >
            Generate Bill & Complete Session
          </button>
        </div>
      </Modal>
    </motion.div>
  )
}
