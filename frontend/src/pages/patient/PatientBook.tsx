// FILE: src/pages/patient/PatientBook.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext, useSearchParams, useNavigate } from 'react-router-dom'
import { Calendar, ArrowLeft } from 'lucide-react'
import { GlassCard } from '../../components/GlassCard'
import { StatusPill } from '../../components/StatusPill'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../../components/Toast'
import { getAllDoctors, getAllAppointments, createAppointment } from '../../api'
import type { Patient, Doctor, Appointment } from '../../types'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export const PatientBook = () => {
  const patient = useOutletContext<Patient>()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialDoctorId = searchParams.get('doctorId')

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([])
  const [selectedDoctorApps, setSelectedDoctorApps] = useState<Appointment[]>([])
  const { toastMsg, toastType, visible, showToast } = useToast()

  const [formData, setFormData] = useState({
    doctor_id: initialDoctorId ? parseInt(initialDoctorId) : 0,
    appointment_date: '',
    appointment_time: ''
  })

  const loadAppointments = () => {
    getAllAppointments().then(apps => {
      setMyAppointments(apps.filter(a => a.patient_id === patient.patient_id).reverse())
      if (formData.doctor_id) {
        setSelectedDoctorApps(apps.filter(a => a.doctor_id === formData.doctor_id && a.status === 'Scheduled'))
      }
    })
  }

  useEffect(() => {
    getAllDoctors().then(docs => {
      setDoctors(docs)
      if (docs.length > 0 && !formData.doctor_id) {
        setFormData(prev => ({ ...prev, doctor_id: docs[0].doctor_id }))
      }
    })
    loadAppointments()
  }, [])

  useEffect(() => {
    if (formData.doctor_id) {
      getAllAppointments().then(apps => {
        setSelectedDoctorApps(apps.filter(a => a.doctor_id === formData.doctor_id && a.status === 'Scheduled'))
      })
    }
  }, [formData.doctor_id])

  const handleBook = async () => {
    if (!formData.doctor_id || !formData.appointment_date || !formData.appointment_time) {
      showToast('Please fill all fields', 'error')
      return
    }
    try {
      await createAppointment({
        patient_id: patient.patient_id,
        doctor_id: formData.doctor_id,
        appointment_date: formData.appointment_date,
        appointment_time: formData.appointment_time
      })
      showToast('Appointment booked successfully', 'success')
      setFormData(prev => ({ ...prev, appointment_date: '', appointment_time: '' }))
      loadAppointments()
    } catch {
      showToast('Failed to book — try again', 'error')
    }
  }

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-6">
      <Toast message={toastMsg} type={toastType} visible={visible} />

      <button 
        onClick={() => navigate(`/patient/${patient.patient_id}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>

      <GlassCard noHover>
        <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Book an appointment</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 block uppercase tracking-wide">Doctor</label>
            <select
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.doctor_id}
              onChange={e => setFormData({ ...formData, doctor_id: parseInt(e.target.value) })}
            >
              {doctors.map(d => (
                <option key={d.doctor_id} value={d.doctor_id}>{d.name} ({d.specialization})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 block uppercase tracking-wide">Date</label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.appointment_date}
              onChange={e => setFormData({ ...formData, appointment_date: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 block uppercase tracking-wide">Time</label>
            <input
              type="time"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.appointment_time}
              onChange={e => setFormData({ ...formData, appointment_time: e.target.value })}
            />
          </div>
        </div>
        
        {selectedDoctorApps.length > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 text-sm text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-blue-700 dark:text-blue-400 block mb-1">Already booked times for this doctor:</span>
            {selectedDoctorApps.map(a => `${a.appointment_date} at ${a.appointment_time}`).join(', ')}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleBook}
          className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
        >
          Confirm booking
        </motion.button>
      </GlassCard>

      <GlassCard noHover>
        <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">My appointments</h3>
        {myAppointments.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="mx-auto text-slate-300 dark:text-slate-600 mb-3" size={48} />
            <p className="text-slate-500 dark:text-slate-400">No appointments yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Doctor</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Specialization</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Date</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Time</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {myAppointments.map(app => {
                  const doc = doctors.find(d => d.doctor_id === app.doctor_id)
                  return (
                    <tr key={app.appointment_id}>
                      <td className="py-3 text-sm font-medium text-slate-800 dark:text-slate-200">{app.doctor_name}</td>
                      <td className="py-3 text-sm text-slate-500">{doc?.specialization || '—'}</td>
                      <td className="py-3 text-sm text-slate-600 dark:text-slate-400">{app.appointment_date}</td>
                      <td className="py-3 text-sm text-slate-600 dark:text-slate-400">{app.appointment_time}</td>
                      <td className="py-3"><StatusPill status={app.status} /></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </motion.div>
  )
}
