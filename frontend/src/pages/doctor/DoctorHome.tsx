// FILE: src/pages/doctor/DoctorHome.tsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion as m } from 'framer-motion'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { 
  Calendar, Users, Clock, ArrowRight, 
  Stethoscope, Activity, Star, UserCheck, Wallet, DollarSign
} from 'lucide-react'
import { getDoctorById, getAllAppointments, getAllBills } from '../../api'
import type { Doctor, Appointment, Bill } from '../../types'

export const DoctorHome = () => {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [apps, setApps] = useState<Appointment[]>([])
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!doctorId) return
    Promise.all([
      getDoctorById(parseInt(doctorId)),
      getAllAppointments(),
      getAllBills()
    ]).then(([d, allApps, allBills]) => {
      setDoctor(d)
      setApps((allApps || []).filter(a => a && a.doctor_id === d.doctor_id).reverse())
      // Filter bills that belong to this doctor's patients or are generally relevant
      // Since bills don't have doctor_id, we can show total stats or filter by patient names if we had a link
      // For now, let's show stats for all patients treated by this doctor
      const myPatientIds = new Set(allApps.filter(a => a.doctor_id === d.doctor_id).map(a => a.patient_id))
      setBills(allBills.filter(b => myPatientIds.has(b.patient_id)))
      setLoading(false)
    }).catch((err) => {
      console.error(err)
      navigate('/')
    })
  }, [doctorId, navigate])

  if (loading) return <SkeletonCard height="h-screen" />
  if (!doctor) return <div className="p-8 text-center">Doctor profile not found.</div>

  const upcomingApp = apps.find((a: Appointment) => a && a.status === 'Scheduled')
  const completedCount = apps.filter((a: Appointment) => a && a.status === 'Completed').length
  const totalUpcoming = apps.filter((a: Appointment) => a && a.status === 'Scheduled').length

  const totalRevenue = bills.filter((b: Bill) => b.payment_status === 'Paid').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)
  const outstandingRevenue = bills.filter((b: Bill) => b.payment_status === 'Pending').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)

  return (
    <m.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-8 pb-12"
    >
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-blue-700 p-8 md:p-12 text-white shadow-2xl shadow-indigo-900/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="flex items-center gap-3 bg-white/20 w-fit px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
             <UserCheck size={14}/> Verified Physician
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
            Welcome Back, <br />
            {doctor.name || 'Doctor'}
          </h1>
          <p className="text-indigo-50 font-medium text-lg leading-relaxed opacity-90">
            {doctor.specialization || 'General'} Specialist · {doctor.experience_years || 0} Years Experience
          </p>
          <m.button 
            whileHover={{ x: 5 }}
            onClick={() => navigate(`/doctor/${doctorId}/profile`)}
            className="flex items-center gap-2 text-indigo-50 font-bold hover:text-white transition-all group pt-2"
          >
            Update your professional bio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </m.button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             <GlassCard noHover className="p-6 border-l-4 border-l-blue-500">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Upcoming</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white">{totalUpcoming}</p>
                <p className="text-xs text-slate-500 mt-1">Scheduled Visits</p>
             </GlassCard>
             <GlassCard noHover className="p-6 border-l-4 border-l-emerald-500">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Revenue</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-500 mt-1">Total Collected</p>
             </GlassCard>
             <GlassCard noHover className="p-6 border-l-4 border-l-amber-500">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Outstanding</p>
                <p className="text-3xl font-black text-rose-500">₹{outstandingRevenue.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-500 mt-1">Pending Invoices</p>
             </GlassCard>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <m.button 
               whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
               onClick={() => navigate(`/doctor/${doctorId}/appointments`)}
               className="flex items-center justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-sm group"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center">
                   <Calendar size={24}/>
                 </div>
                 <div className="text-left">
                   <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">My Schedule</p>
                   <p className="text-xs text-slate-500">Manage Appointments</p>
                 </div>
               </div>
               <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
             </m.button>

             <m.button 
               whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
               onClick={() => navigate(`/doctor/${doctorId}/patients`)}
               className="flex items-center justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-sm group"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                   <Users size={24}/>
                 </div>
                 <div className="text-left">
                   <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Patients</p>
                   <p className="text-xs text-slate-500">View History & Records</p>
                 </div>
               </div>
               <ArrowRight size={20} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
             </m.button>
          </div>

          {/* Recent Activity Log */}
          <GlassCard noHover className="space-y-6">
             <div className="flex justify-between items-center">
               <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                 <Activity size={20} className="text-indigo-600"/> Recent Sessions
               </h3>
               <button onClick={() => navigate(`/doctor/${doctorId}/appointments`)} className="text-xs font-bold text-indigo-600 hover:underline uppercase tracking-widest">Full Log</button>
             </div>
             
             <div className="space-y-3">
               {apps.length === 0 ? (
                 <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
                    <p className="text-sm text-slate-500 italic">No appointments recorded yet.</p>
                 </div>
               ) : (
                 apps.slice(0, 5).map(app => (
                   <div key={app.appointment_id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-white/5 group transition-all">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 text-indigo-600 flex items-center justify-center text-xs font-black uppercase shadow-sm">
                         {app.patient_name ? app.patient_name.charAt(0) : 'P'}
                       </div>
                       <div>
                         <p className="text-sm font-black text-slate-800 dark:text-white">{app.patient_name}</p>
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
             <GlassCard noHover className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white border-none shadow-xl shadow-indigo-600/20">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-4">
                  <Clock size={12}/> Next Patient
                </div>
                <p className="text-2xl font-black mb-1">{upcomingApp.patient_name}</p>
                <p className="text-sm opacity-90 mb-6">{upcomingApp.appointment_date} at {upcomingApp.appointment_time}</p>
                <m.button 
                  whileHover={{ scale: 1.05 }}
                  onClick={() => navigate(`/doctor/${doctorId}/appointments`)}
                  className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-2xl text-xs font-bold transition-all border border-white/20"
                >
                  View Records
                </m.button>
             </GlassCard>
           ) : (
             <GlassCard noHover className="bg-slate-100 dark:bg-slate-800/50 border-dashed">
                <p className="text-sm text-center text-slate-500 font-medium italic">No pending patients.</p>
             </GlassCard>
           )}

           {/* Professional Card Summary */}
           <GlassCard noHover className="space-y-6">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Star size={14}/> Professional Details</h4>
              <div className="space-y-3">
                 <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Specialization</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{doctor.specialization}</p>
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{doctor.phone}</p>
                 </div>
              </div>
              <button 
                onClick={() => navigate(`/doctor/${doctorId}/profile`)}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 py-3 rounded-2xl text-xs font-bold transition-all"
              >
                Edit Profile
              </button>
           </GlassCard>

        </div>

      </div>
    </m.div>
  )
}
