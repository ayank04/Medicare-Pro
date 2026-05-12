// FILE: src/pages/admin/AdminPatientDetail.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getPatientById, getAllAppointments, getAllBills } from '../../api'
import type { Patient, Appointment, Bill } from '../../types'
import { User, Phone, MapPin, Calendar, CreditCard, ArrowLeft, Mail, Droplets } from 'lucide-react'

export const AdminPatientDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [apps, setApps] = useState<Appointment[]>([])
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    Promise.all([
      getPatientById(parseInt(id)),
      getAllAppointments(),
      getAllBills()
    ]).then(([p, allApps, allBills]) => {
      setPatient(p)
      setApps(allApps.filter(a => a.patient_id === p.patient_id).reverse())
      setBills(allBills.filter(b => b.patient_id === p.patient_id).reverse())
      setLoading(false)
    }).catch(() => navigate('/admin/patients'))
  }, [id, navigate])

  if (loading) return <SkeletonCard height="h-screen" />
  if (!patient) return null

  const totalPaid = bills.filter(b => b.payment_status === 'Paid').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)
  const totalPending = bills.filter(b => b.payment_status === 'Pending').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-12">
      <button 
        onClick={() => navigate('/admin/patients')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Patients
      </button>

      {/* Profile Header Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard noHover className="lg:col-span-2 flex items-center gap-8 p-8 border-l-8 border-l-blue-600">
          <div className="w-24 h-24 rounded-3xl bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold shrink-0">
            {patient.name[0]}
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">{patient.name}</h2>
            <div className="flex flex-wrap gap-3">
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                ID: #{patient.patient_id}
              </span>
              <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <User size={12}/> {patient.age}y · {patient.gender}
              </span>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 gap-4">
          <div className="p-6 rounded-[2rem] bg-emerald-500 text-white shadow-xl shadow-emerald-500/20">
            <p className="text-xs font-bold uppercase opacity-80 mb-1 tracking-widest">Total Revenue</p>
            <p className="text-3xl font-black">₹{totalPaid.toLocaleString('en-IN')}</p>
          </div>
          <div className="p-6 rounded-[2rem] bg-rose-500 text-white shadow-xl shadow-rose-500/20">
            <p className="text-xs font-bold uppercase opacity-80 mb-1 tracking-widest">Outstanding</p>
            <p className="text-3xl font-black">₹{totalPending.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Bento */}
        <GlassCard noHover className="space-y-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Phone size={18} className="text-blue-500"/> Contact Info
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500"><Phone size={14}/></div>
              <p className="font-medium text-slate-700 dark:text-slate-300">{patient.phone}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500"><Mail size={14}/></div>
              <p className="font-medium text-slate-700 dark:text-slate-300">{patient.email || 'no-email@medicare.pro'}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500"><MapPin size={14}/></div>
              <p className="font-medium text-slate-700 dark:text-slate-300 leading-relaxed">{patient.address}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500"><Droplets size={14}/></div>
              <p className="font-medium text-slate-700 dark:text-slate-300 uppercase tracking-widest">{patient.blood_group || 'Not Set'}</p>
            </div>
          </div>
        </GlassCard>

        {/* Recent Appointments Bento */}
        <GlassCard noHover className="lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Calendar size={18} className="text-violet-500"/> Visit History
          </h3>
          <div className="space-y-3">
            {apps.length === 0 ? <p className="text-slate-400 text-sm italic">No records found.</p> : 
              apps.map(app => (
                <div key={app.appointment_id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 flex items-center justify-center text-xs font-bold uppercase">
                      {app.doctor_name[4]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">{app.doctor_name}</p>
                      <p className="text-xs text-slate-500">{app.appointment_date} · {app.appointment_time}</p>
                    </div>
                  </div>
                  <StatusPill status={app.status} />
                </div>
              ))
            }
          </div>
        </GlassCard>
      </div>

      {/* Transaction Bento */}
      <GlassCard noHover>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          <CreditCard size={18} className="text-emerald-500"/> Financial Transactions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                <th className="pb-4 px-4">Bill ID</th>
                <th className="pb-4 px-4">Date</th>
                <th className="pb-4 px-4">Method</th>
                <th className="pb-4 px-4">Amount</th>
                <th className="pb-4 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {bills.map(bill => (
                <tr key={bill.bill_id} className="text-sm">
                  <td className="py-4 px-4 font-bold text-slate-800 dark:text-white">#{bill.bill_id}</td>
                  <td className="py-4 px-4 text-slate-500">{new Date(bill.created_at || '').toLocaleDateString()}</td>
                  <td className="py-4 px-4 text-slate-500">{bill.payment_method || 'Cash'}</td>
                  <td className="py-4 px-4 font-black text-slate-800 dark:text-white">₹{bill.amount}</td>
                  <td className="py-4 px-4 text-right"><StatusPill status={bill.payment_status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Danger Zone */}
      <div className="pt-8">
        <GlassCard noHover className="border border-rose-100 dark:border-rose-900/30 bg-rose-50/50 dark:bg-rose-900/10 p-8 flex items-center justify-between">
          <div>
            <h4 className="text-lg font-black text-rose-600 mb-1">Danger Zone</h4>
            <p className="text-sm text-rose-500/70 font-medium">Permanently remove this patient and all associated medical records from the system.</p>
          </div>
          <button 
            onClick={async () => {
              if (window.confirm('Are you absolutely sure you want to delete this patient? This action cannot be undone.')) {
                try {
                  await import('../../api').then(api => api.deletePatient(parseInt(id!)))
                  navigate('/admin/patients')
                } catch {
                  alert('Failed to delete patient. Ensure there are no active dependencies.')
                }
              }
            }}
            className="px-8 py-3 bg-rose-600 text-white font-black rounded-2xl hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/20"
          >
            Delete Patient Account
          </button>
        </GlassCard>
      </div>
    </motion.div>
  )
}
