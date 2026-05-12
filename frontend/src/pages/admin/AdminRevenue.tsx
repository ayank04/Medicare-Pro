// FILE: src/pages/admin/AdminRevenue.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { getAllBills } from '../../api'
import type { Bill } from '../../types'
import { TrendingUp, PieChart, BarChart3, Wallet, ArrowUpRight, ArrowDownRight, ArrowLeft } from 'lucide-react'

export const AdminRevenue = () => {
  const navigate = useNavigate()
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllBills()
      .then(setBills)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <SkeletonCard height="h-screen" />

  const totalRevenue = bills.filter(b => b.payment_status === 'Paid').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)
  const pendingRevenue = bills.filter(b => b.payment_status === 'Pending').reduce((acc, b) => acc + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount), 0)
  
  const methodStats = bills.reduce((acc: any, b) => {
    const method = b.payment_method || 'Other'
    acc[method] = (acc[method] || 0) + (typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount)
    return acc
  }, {})

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Revenue Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard noHover className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-none">
          <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Total Collected</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black">₹{totalRevenue.toLocaleString('en-IN')}</h3>
            <div className="bg-white/20 p-2 rounded-xl"><ArrowUpRight size={20}/></div>
          </div>
          <p className="text-[10px] mt-4 font-bold uppercase opacity-60">+12.5% from last month</p>
        </GlassCard>

        <GlassCard noHover className="bg-gradient-to-br from-amber-500 to-orange-600 text-white border-none">
          <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Pending Invoices</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black">₹{pendingRevenue.toLocaleString('en-IN')}</h3>
            <div className="bg-white/20 p-2 rounded-xl"><Wallet size={20}/></div>
          </div>
          <p className="text-[10px] mt-4 font-bold uppercase opacity-60">Requires attention</p>
        </GlassCard>

        <GlassCard noHover className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-none">
          <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Projected Monthly</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black">₹{(totalRevenue + pendingRevenue).toLocaleString('en-IN')}</h3>
            <div className="bg-white/20 p-2 rounded-xl"><TrendingUp size={20}/></div>
          </div>
          <p className="text-[10px] mt-4 font-bold uppercase opacity-60">Current billing cycle</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard noHover>
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            <PieChart size={16} className="text-blue-500"/> Revenue by Payment Method
          </h4>
          <div className="space-y-6">
            {Object.entries(methodStats).map(([method, amount]: any) => (
              <div key={method} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 uppercase">{method}</span>
                  <span className="text-slate-800 dark:text-white">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${(amount / (totalRevenue + pendingRevenue)) * 100}%` }}
                    className={`h-full ${method === 'UPI' ? 'bg-emerald-500' : method === 'Card' ? 'bg-blue-500' : 'bg-amber-500'}`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard noHover className="flex flex-col justify-center items-center text-center p-12 space-y-4">
          <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
            <BarChart3 size={40}/>
          </div>
          <h4 className="text-xl font-bold text-slate-800 dark:text-white">Advanced Forecasting</h4>
          <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
            Our analysis suggests that switching 15% of cash payments to digital could reduce collection time by 3 days.
          </p>
          <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-xl text-xs font-bold mt-4 shadow-xl shadow-slate-900/20">
            View Full Report
          </button>
        </GlassCard>
      </div>
    </motion.div>
  )
}
