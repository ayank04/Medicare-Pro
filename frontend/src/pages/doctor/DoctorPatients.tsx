// FILE: src/pages/doctor/DoctorPatients.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getAllAppointments, getPatientById } from '../../api'
import type { Doctor, Appointment, Patient } from '../../types'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } }
}

interface PatientWithHistory {
  patient: Patient
  history: Appointment[]
}

export const DoctorPatients = () => {
  const doctor = useOutletContext<Doctor>()
  const navigate = useNavigate()
  const [patients, setPatients] = useState<PatientWithHistory[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})

  useEffect(() => {
    const loadData = async () => {
      try {
        const apps = await getAllAppointments()
        const myApps = apps.filter(a => a.doctor_id === doctor.doctor_id).reverse()
        
        const uniquePatientIds = [...new Set(myApps.map(a => a.patient_id))]
        
        const patientPromises = uniquePatientIds.map(id => getPatientById(id))
        const patientDetails = await Promise.all(patientPromises)
        
        const mapped = patientDetails.map(p => ({
          patient: p,
          history: myApps.filter(a => a.patient_id === p.patient_id)
        }))
        
        setPatients(mapped)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [doctor.doctor_id])

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><SkeletonCard height="h-64" count={6} /></div>

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible">
      <button 
        onClick={() => navigate(`/doctor/${doctor.doctor_id}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-violet-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Overview
      </button>
      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Patient Roster</h2>

      {patients.length === 0 ? (
        <GlassCard noHover className="text-center py-12">
          <p className="text-slate-500 dark:text-slate-400">You haven't seen any patients yet.</p>
        </GlassCard>
      ) : (
        <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients.map(({ patient, history }) => {
            const isExpanded = expanded[patient.patient_id] || false
            const visibleHistory = isExpanded ? history : history.slice(0, 3)
            
            return (
              <motion.div key={patient.patient_id} variants={item}>
                <GlassCard className="h-full flex flex-col">
                  <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="w-12 h-12 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-lg font-bold shrink-0">
                      {patient.name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">{patient.name}</h3>
                      <p className="text-xs text-slate-500">{patient.age}y · {patient.gender}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4 text-sm">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Last seen</span>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{history[0].appointment_date}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Total visits</span>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{history.length}</span>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2">History</span>
                    <div className="space-y-2">
                      {visibleHistory.map(app => (
                        <div key={app.appointment_id} className="flex items-center justify-between text-xs">
                          <span className="text-slate-600 dark:text-slate-400">{app.appointment_date} · {app.appointment_time}</span>
                          <StatusPill status={app.status} />
                        </div>
                      ))}
                    </div>
                    {history.length > 3 && (
                      <button 
                        onClick={() => setExpanded(prev => ({...prev, [patient.patient_id]: !prev[patient.patient_id]}))}
                        className="text-xs font-bold text-violet-600 hover:text-violet-700 mt-3 block w-full text-center py-1 bg-violet-50 dark:bg-violet-900/20 rounded-md transition-colors"
                      >
                        {isExpanded ? 'Show less' : `See all (${history.length})`}
                      </button>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      )}
    </motion.div>
  )
}
