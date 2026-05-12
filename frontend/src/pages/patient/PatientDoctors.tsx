// FILE: src/pages/patient/PatientDoctors.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext, useNavigate } from 'react-router-dom'
import { Phone, ArrowLeft } from 'lucide-react'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { getAllDoctors } from '../../api'
import type { Patient, Doctor } from '../../types'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } }
}

export const PatientDoctors = () => {
  const patient = useOutletContext<Patient>()
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllDoctors().then(setDoctors).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"><SkeletonCard count={6} /></div>

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible">
      <button 
        onClick={() => navigate(`/patient/${patient.patient_id}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Our Specialists</h2>
      
      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map(doc => (
          <motion.div key={doc.doctor_id} variants={item}>
            <GlassCard className="flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold mb-4 shrink-0">
                {doc.name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
              </div>
              <h3 className="text-base font-semibold text-slate-800 dark:text-white mb-2">{doc.name}</h3>
              <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-full px-2.5 py-0.5 text-xs font-medium mb-4">
                {doc.specialization}
              </span>
              <div className="flex items-center gap-1 text-sm text-slate-400 mb-6 mt-auto">
                <Phone size={14} />
                <span>{doc.phone}</span>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(`/patient/${patient.patient_id}/book?doctorId=${doc.doctor_id}`)}
                className="w-full border border-teal-200 dark:border-teal-700/50 hover:bg-teal-50 dark:hover:bg-teal-900/20 text-teal-600 dark:text-teal-400 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              >
                Book with this doctor
              </motion.button>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
