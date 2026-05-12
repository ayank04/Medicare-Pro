// FILE: src/pages/admin/AdminDoctors.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { Modal } from '../../components/Modal'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../../components/Toast'
import { getAllDoctors, createDoctor, getAllAppointments } from '../../api'
import type { Doctor, Appointment } from '../../types'
import { ArrowLeft } from 'lucide-react'

export const AdminDoctors = () => {
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const { toastMsg, toastType, visible, showToast } = useToast()

  const [newDoc, setNewDoc] = useState({
    name: '', specialization: '', phone: '', experience_years: 0, bio: ''
  })

  const loadData = () => {
    Promise.all([getAllDoctors(), getAllAppointments()])
      .then(([d, a]) => {
        setDoctors(d)
        setAppointments(a)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadData() }, [])

  const handleAdd = async () => {
    if (!newDoc.name || !newDoc.specialization) {
      showToast('Name and Specialization required', 'error')
      return
    }
    try {
      await createDoctor(newDoc)
      showToast('Doctor onboarded successfully', 'success')
      setIsAdding(false)
      setNewDoc({ name: '', specialization: '', phone: '', experience_years: 0, bio: '' })
      loadData()
    } catch {
      showToast('Failed to add doctor', 'error')
    }
  }

  if (loading) return <SkeletonCard height="h-64" />

  const getDoctorStats = (doctorId: number) => {
    const docApps = appointments.filter(a => a.doctor_id === doctorId)
    const uniquePatients = [...new Set(docApps.map(a => a.patient_id))].length
    return { uniquePatients }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <Toast message={toastMsg} type={toastType} visible={visible} />
      
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Doctor Management</h2>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          + Onboard New Doctor
        </motion.button>
      </div>

      <GlassCard noHover className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Doctor</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Specialization</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Patients Treated</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {doctors.map((d) => {
                const stats = getDoctorStats(d.doctor_id)
                return (
                  <tr key={d.doctor_id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => navigate(`/admin/doctors/${d.doctor_id}`)}
                        className="text-sm font-bold text-violet-600 dark:text-violet-400 hover:underline text-left"
                      >
                        {d.name}
                      </button>
                      <p className="text-xs text-slate-500">{d.phone}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md text-xs font-medium">
                        {d.specialization}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{stats.uniquePatients} Patients</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => navigate(`/admin/doctors/${d.doctor_id}`)}
                        className="text-xs font-bold text-slate-400 hover:text-violet-600 uppercase tracking-tighter"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Add Doctor Modal */}
      <Modal isOpen={isAdding} onClose={() => setIsAdding(false)} title="Onboard New Doctor">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Full Name</label>
              <input type="text" placeholder="Dr. John Doe" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm outline-none" value={newDoc.name} onChange={e => setNewDoc({...newDoc, name: e.target.value})} />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Specialty</label>
              <input type="text" placeholder="e.g. Cardiology" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm outline-none" value={newDoc.specialization} onChange={e => setNewDoc({...newDoc, specialization: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Phone</label>
              <input type="text" placeholder="+91 XXXXX XXXXX" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm outline-none" value={newDoc.phone} onChange={e => setNewDoc({...newDoc, phone: e.target.value})} />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Years of Experience</label>
              <input type="number" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm outline-none" value={newDoc.experience_years} onChange={e => setNewDoc({...newDoc, experience_years: parseInt(e.target.value) || 0})} />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Short Bio</label>
            <textarea rows={3} className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm outline-none" value={newDoc.bio} onChange={e => setNewDoc({...newDoc, bio: e.target.value})} />
          </div>
          <button onClick={handleAdd} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-sm font-bold shadow-lg shadow-blue-600/20 transition-all mt-4">Add Doctor</button>
        </div>
      </Modal>
    </motion.div>
  )
}
