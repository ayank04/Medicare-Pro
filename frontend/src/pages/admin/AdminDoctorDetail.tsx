// FILE: src/pages/admin/AdminDoctorDetail.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getDoctorById, getAllAppointments } from '../../api'
import type { Doctor, Appointment } from '../../types'
import { Stethoscope, Phone, Award, Users, Calendar, ArrowLeft, Heart, Briefcase } from 'lucide-react'

export const AdminDoctorDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [apps, setApps] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    Promise.all([
      getDoctorById(parseInt(id)),
      getAllAppointments()
    ]).then(([d, allApps]) => {
      setDoctor(d)
      setApps(allApps.filter(a => a.doctor_id === d.doctor_id).reverse())
      setLoading(false)
    }).catch(() => navigate('/admin/doctors'))
  }, [id, navigate])

  if (loading) return <SkeletonCard height="h-screen" />
  if (!doctor) return null

  const uniquePatients = [...new Set(apps.map(a => a.patient_id))].length
  const completedRate = apps.length > 0 ? Math.round((apps.filter(a => a.status === 'Completed').length / apps.length) * 100) : 0

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-12">
      <button 
        onClick={() => navigate('/admin/doctors')}
        className="flex items-center gap-2 text-slate-500 hover:text-violet-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Doctors
      </button>

      {/* Header Bento Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard noHover className="lg:col-span-2 flex flex-col md:flex-row items-center gap-8 p-8 border-l-8 border-l-violet-600 bg-gradient-to-r from-violet-500/5 to-transparent">
          <div className="w-32 h-32 rounded-[2.5rem] bg-violet-600 text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-violet-600/30 shrink-0">
            {doctor.name.split(' ')[1][0]}
          </div>
          <div className="space-y-4 text-center md:text-left">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white leading-tight">{doctor.name}</h2>
              <p className="text-violet-600 font-bold uppercase tracking-widest text-sm">{doctor.specialization}</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                <Briefcase size={12}/> {doctor.experience_years} Years Exp
              </span>
              <span className="bg-violet-100 dark:bg-violet-900/30 text-violet-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                <Users size={12}/> {uniquePatients} Total Patients
              </span>
            </div>
          </div>
        </GlassCard>

        <GlassCard noHover className="bg-violet-600 text-white overflow-hidden relative">
          <Heart className="absolute -right-4 -bottom-4 text-white/10" size={120} />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-6">Patient Satisfaction</p>
          <p className="text-6xl font-black mb-2">{completedRate}%</p>
          <p className="text-xs opacity-70">Based on {apps.length} successfully completed sessions.</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Info Column */}
        <div className="space-y-6">
          <GlassCard noHover className="space-y-6">
            <div className="space-y-1">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Phone size={12}/> Primary Contact
              </h4>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{doctor.phone}</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Stethoscope size={12}/> Department
              </h4>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{doctor.specialization} Unit</p>
            </div>
          </GlassCard>

          <GlassCard noHover className="bg-slate-900 dark:bg-slate-800 text-white">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">About the Specialist</h4>
            <p className="text-sm italic leading-relaxed opacity-90 font-medium">"{doctor.bio || 'Professional background is currently being updated for this specialist.'}"</p>
          </GlassCard>
        </div>

        {/* Activity Column */}
        <GlassCard noHover className="lg:col-span-3">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Calendar size={18} className="text-violet-500"/> Full Schedule & Patient Logs
          </h3>
          <div className="space-y-3">
            {apps.length === 0 ? <p className="text-slate-400 text-sm italic">This specialist hasn't recorded any sessions yet.</p> : 
              apps.map(app => (
                <div key={app.appointment_id} className="flex items-center justify-between p-5 rounded-3xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-white/5 group hover:bg-white dark:hover:bg-slate-800 transition-all duration-300">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-slate-400 group-hover:text-violet-600 group-hover:bg-violet-50 transition-all flex items-center justify-center text-lg font-black shadow-sm">
                      {app.patient_name[0]}
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-800 dark:text-white">{app.patient_name}</p>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{app.appointment_date} · {app.appointment_time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusPill status={app.status} />
                    <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">Record ID: #{app.appointment_id}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </GlassCard>
      </div>

      {/* Danger Zone */}
      <div className="pt-8">
        <GlassCard noHover className="border border-rose-100 dark:border-rose-900/30 bg-rose-50/50 dark:bg-rose-900/10 p-8 flex items-center justify-between">
          <div>
            <h4 className="text-lg font-black text-rose-600 mb-1">Danger Zone</h4>
            <p className="text-sm text-rose-500/70 font-medium">Permanently remove this specialist and all their clinical records from the hospital database.</p>
          </div>
          <button 
            onClick={async () => {
              if (window.confirm('Are you absolutely sure you want to delete this doctor? This will remove them from the system permanently.')) {
                try {
                  await import('../../api').then(api => api.deleteDoctor(parseInt(id!)))
                  navigate('/admin/doctors')
                } catch {
                  alert('Failed to delete doctor. Ensure there are no active dependencies.')
                }
              }
            }}
            className="px-8 py-3 bg-rose-600 text-white font-black rounded-2xl hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/20"
          >
            Revoke Credentials & Delete
          </button>
        </GlassCard>
      </div>
    </motion.div>
  )
}
