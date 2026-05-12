// FILE: src/pages/doctor/DoctorProfile.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion as m } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../../components/Toast'
import { getDoctorById, updateDoctor } from '../../api'
import type { Doctor } from '../../types'
import { Stethoscope, Phone, Save, Edit3, X, Award, Info, FileText, ArrowLeft } from 'lucide-react'

export const DoctorProfile = () => {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const { toastMsg, toastType, visible, showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [formData, setFormData] = useState({
    name: '', specialization: '', phone: '', experience_years: 0, bio: ''
  })

  useEffect(() => {
    if (!doctorId) return
    getDoctorById(parseInt(doctorId))
      .then(d => {
        setDoctor(d)
        setFormData({
          name: d.name,
          specialization: d.specialization,
          phone: d.phone,
          experience_years: d.experience_years || 0,
          bio: d.bio || ''
        })
      })
      .finally(() => setLoading(false))
  }, [doctorId])

  const handleSave = async () => {
    if (!doctorId) return
    try {
      const updated = await updateDoctor(parseInt(doctorId), formData)
      setDoctor(updated)
      setIsEditing(false)
      showToast('Professional profile updated', 'success')
    } catch {
      showToast('Update failed', 'error')
    }
  }

  if (loading) return <SkeletonCard height="h-screen" />
  if (!doctor) return null

  return (
    <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl mx-auto">
      <Toast message={toastMsg} type={toastType} visible={visible} />
      
      <button 
        onClick={() => navigate(`/doctor/${doctorId}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-violet-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Overview
      </button>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Professional Profile</h2>
        <button 
          onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            isEditing 
            ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' 
            : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
          }`}
        >
          {isEditing ? <><X size={16}/> Cancel</> : <><Edit3 size={16}/> Edit Details</>}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard noHover className="md:col-span-1 text-center py-10 space-y-4 border-t-8 border-t-indigo-600">
          <div className="w-24 h-24 rounded-3xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center text-3xl font-black mx-auto shadow-inner uppercase">
            {doctor.name[4] || 'D'}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{doctor.name}</h3>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{doctor.specialization}</p>
          </div>
        </GlassCard>

        <GlassCard noHover className="md:col-span-2 p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Display Name</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">{doctor.name}</p>
                )}
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Specialization</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Stethoscope size={14} className="text-indigo-500"/> {doctor.specialization}</p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Phone Number</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Phone size={14} className="text-indigo-500"/> {doctor.phone}</p>
                )}
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Years of Experience</label>
                {isEditing ? (
                  <input type="number" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" value={formData.experience_years} onChange={e => setFormData({...formData, experience_years: parseInt(e.target.value) || 0})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Award size={14} className="text-indigo-500"/> {doctor.experience_years} Years</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Professional Bio</label>
            {isEditing ? (
              <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
            ) : (
              <p className="text-sm text-slate-500 leading-relaxed italic">{doctor.bio || 'No bio provided yet.'}</p>
            )}
          </div>

          {isEditing && (
            <m.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 mt-4"
            >
              <Save size={20}/> Save Professional Changes
            </m.button>
          )}
        </GlassCard>
      </div>
    </m.div>
  )
}
