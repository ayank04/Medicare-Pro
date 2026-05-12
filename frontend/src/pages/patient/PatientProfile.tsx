// FILE: src/pages/patient/PatientProfile.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion as m } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../../components/Toast'
import { getPatientById, updatePatient } from '../../api'
import type { Patient } from '../../types'
import { User, Phone, MapPin, Droplets, Mail, Save, Edit3, X, ArrowLeft } from 'lucide-react'

export const PatientProfile = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const { toastMsg, toastType, visible, showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [patient, setPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState({
    name: '', age: 0, gender: '', phone: '', address: '', blood_group: '', email: ''
  })

  useEffect(() => {
    if (!patientId) return
    getPatientById(parseInt(patientId))
      .then(p => {
        setPatient(p)
        setFormData({
          name: p.name || '',
          age: p.age || 0,
          gender: p.gender || 'Male',
          phone: p.phone || '',
          address: p.address || '',
          blood_group: p.blood_group || '',
          email: p.email || ''
        })
      })
      .finally(() => setLoading(false))
  }, [patientId])

  const handleSave = async () => {
    if (!patientId) return
    try {
      const updated = await updatePatient(parseInt(patientId), formData)
      setPatient(updated)
      setIsEditing(false)
      showToast('Profile updated successfully', 'success')
    } catch {
      showToast('Failed to update profile', 'error')
    }
  }

  if (loading) return <SkeletonCard height="h-screen" />
  if (!patient) return null

  return (
    <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl mx-auto">
      <Toast message={toastMsg} type={toastType} visible={visible} />
      
      <button 
        onClick={() => navigate(`/patient/${patientId}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">My Profile</h2>
        <button 
          onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            isEditing 
            ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' 
            : 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
          }`}
        >
          {isEditing ? <><X size={16}/> Cancel</> : <><Edit3 size={16}/> Edit Profile</>}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard noHover className="md:col-span-1 text-center py-10 space-y-4 border-t-8 border-t-teal-600">
          <div className="w-24 h-24 rounded-3xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 flex items-center justify-center text-3xl font-black mx-auto shadow-inner">
            {patient.name ? patient.name[0] : 'P'}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{patient.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Patient ID: #{patient.patient_id}</p>
          </div>
        </GlassCard>

        <GlassCard noHover className="md:col-span-2 p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Full Name</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><User size={14} className="text-teal-500"/> {patient.name}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Age</label>
                  {isEditing ? (
                    <input type="number" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.age} onChange={e => setFormData({...formData, age: parseInt(e.target.value) || 0})} />
                  ) : (
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{patient.age} Years</p>
                  )}
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Gender</label>
                  {isEditing ? (
                    <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  ) : (
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{patient.gender}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Phone Number</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Phone size={14} className="text-teal-500"/> {patient.phone}</p>
                )}
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Email Address</label>
                {isEditing ? (
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                ) : (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Mail size={14} className="text-teal-500"/> {patient.email || 'Not Provided'}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Permanent Address</label>
              {isEditing ? (
                <textarea rows={2} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              ) : (
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-start gap-2"><MapPin size={14} className="text-teal-500 mt-1"/> {patient.address}</p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Blood Group</label>
              {isEditing ? (
                <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500 uppercase" value={formData.blood_group} onChange={e => setFormData({...formData, blood_group: e.target.value})} />
              ) : (
                <p className="text-sm font-bold text-rose-500 flex items-center gap-2"><Droplets size={14}/> {patient.blood_group || 'Unknown'}</p>
              )}
            </div>
          </div>

          {isEditing && (
            <m.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="w-full bg-teal-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-teal-600/20 flex items-center justify-center gap-2 mt-4"
            >
              <Save size={20}/> Save Profile Changes
            </m.button>
          )}
        </GlassCard>
      </div>
    </m.div>
  )
}
