// FILE: src/pages/patient/PatientHome.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion as m } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getPatientById, getAllAppointments, getAllBills } from '../../api'
import type { Patient, Appointment, Bill } from '../../types'
import { 
  Calendar, CreditCard, Clock, 
  ArrowRight, ShieldCheck, PlusCircle, User
} from 'lucide-react'

export const PatientHome = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [apps, setApps] = useState<Appointment[]>([])
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!patientId) return
    Promise.all([
      getPatientById(parseInt(patientId)),
      getAllAppointments(),
      getAllBills()
    ]).then(([p, allApps, allBills]) => {
      setPatient(p)
      setApps((allApps || []).filter(a => a && a.patient_id === p.patient_id).reverse())
      setBills((allBills || []).filter(b => b && b.patient_id === p.patient_id).reverse())
      setLoading(false)
    }).catch((err) => {
      console.error(err)
      navigate('/')
    })
  }, [patientId, navigate])

  if (loading) return <SkeletonCard height="h-screen" />
  if (!patient) return <div className="p-8 text-center">Patient profile not found.</div>

  const upcomingApp = apps.find(a => a && a.status === 'Scheduled')
  const pendingBill = bills.find(b => b && b.payment_status === 'Pending')
  const unpaidTotal = bills.filter(b => b && b.payment_status === 'Pending').reduce((acc, b) => acc + (Number(b.amount) + Number(b.tax)), 0)


  return (
    <m.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-8 pb-12"
    >
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-600 to-emerald-700 p-8 md:p-12 text-white shadow-2xl shadow-teal-900/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="flex items-center gap-3 bg-white/20 w-fit px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
             <ShieldCheck size={14}/> Verified Profile
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
            Hello, <br />
            {patient.name ? patient.name.split(' ')[0] : 'Patient'}!
          </h1>
          <m.button 
            whileHover={{ x: 5 }}
            onClick={() => navigate(`/patient/${patientId}/profile`)}
            className="flex items-center gap-2 text-teal-50 font-bold hover:text-white transition-all group"
          >
            Manage your medical profile <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </m.button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <m.button 
               whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
               onClick={() => navigate(`/patient/${patientId}/book`)}
               className="flex items-center justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-sm group"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 flex items-center justify-center">
                   <PlusCircle size={24}/>
                 </div>
                 <div className="text-left">
                   <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Book Now</p>
                   <p className="text-xs text-slate-500">New Appointment</p>
                 </div>
               </div>
               <ArrowRight size={20} className="text-slate-300 group-hover:text-teal-600 transition-colors" />
             </m.button>

             <m.button 
               whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
               onClick={() => navigate(`/patient/${patientId}/bills`)}
               className="flex items-center justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-sm group"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                   <CreditCard size={24}/>
                 </div>
                 <div className="text-left">
                   <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">My Bills</p>
                   <p className="text-xs text-slate-500">Invoices & Receipts</p>
                 </div>
               </div>
               <ArrowRight size={20} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
             </m.button>
          </div>

          {/* Appointment Log */}
          <GlassCard noHover className="space-y-6">
             <div className="flex justify-between items-center">
               <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                 <Calendar size={20} className="text-teal-600"/> Recent Sessions
               </h3>
               <button onClick={() => navigate(`/patient/${patientId}/doctors`)} className="text-xs font-bold text-teal-600 hover:underline uppercase tracking-widest">Find Doctors</button>
             </div>
             
             <div className="space-y-3">
               {apps.length === 0 ? (
                 <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
                    <p className="text-sm text-slate-500 italic">No appointment history yet. Start your journey today!</p>
                 </div>
               ) : (
                 apps.slice(0, 4).map(app => (
                   <div key={app.appointment_id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-white/5 group transition-all">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 text-teal-600 flex items-center justify-center text-xs font-black uppercase shadow-sm">
                         {app.doctor_name ? app.doctor_name.charAt(0) : 'D'}
                       </div>
                       <div>
                         <p className="text-sm font-black text-slate-800 dark:text-white">{app.doctor_name}</p>
                         <p className="text-xs text-slate-500">{app.appointment_date} · {app.appointment_time}</p>
                       </div>
                     </div>
                     <StatusPill status={app.status} />
                   </div>
                 ))
               )}
             </div>
          </GlassCard>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
           
           {/* Focus Card */}
           {upcomingApp ? (
             <GlassCard noHover className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-xl shadow-blue-600/20">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-4">
                  <Clock size={12}/> Next Appointment
                </div>
                <p className="text-2xl font-black mb-1">{upcomingApp.doctor_name}</p>
                <p className="text-sm opacity-90 mb-6">{upcomingApp.appointment_date} at {upcomingApp.appointment_time}</p>
                <m.button 
                  whileHover={{ scale: 1.05 }}
                  onClick={() => navigate(`/patient/${patientId}/book`)}
                  className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-2xl text-xs font-bold transition-all border border-white/20"
                >
                  Modify Appointment
                </m.button>
             </GlassCard>
           ) : (
             <GlassCard noHover className="bg-slate-100 dark:bg-slate-800/50 border-dashed">
                <p className="text-sm text-center text-slate-500 font-medium italic">No upcoming visits.</p>
             </GlassCard>
           )}

           {/* Financial Summary */}
           <GlassCard noHover className="space-y-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><CreditCard size={14}/> Wallet Status</h4>
              <div className="flex items-center justify-between">
                 <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Outstanding</span>
                 <span className={`text-lg font-black ${unpaidTotal > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                   ₹{unpaidTotal.toLocaleString('en-IN')}
                 </span>
              </div>
              {unpaidTotal > 0 && (
                <button 
                  onClick={() => navigate(`/patient/${patientId}/bills`)}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-2xl text-xs font-bold shadow-lg shadow-rose-500/20"
                >
                  Clear Dues
                </button>
              )}
           </GlassCard>

           {/* Profile Card Summary */}
           <GlassCard noHover className="space-y-6">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><User size={14}/> Account Profile</h4>
              <div className="space-y-2">
                 <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{patient.name}</p>
                 <p className="text-xs text-slate-500">{patient.phone}</p>
                 <p className="text-xs text-slate-500">{patient.address}</p>
              </div>
              <button 
                onClick={() => navigate(`/patient/${patientId}/profile`)}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 py-3 rounded-2xl text-xs font-bold transition-all"
              >
                Edit Details
              </button>
           </GlassCard>

        </div>

      </div>
    </m.div>
  )
}
