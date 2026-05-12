// FILE: src/pages/admin/AdminBillings.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GlassCard } from '../../components/GlassCard'
import { SkeletonCard } from '../../components/SkeletonCard'
import { StatusPill } from '../../components/StatusPill'
import { getAllBills } from '../../api'
import type { Bill } from '../../types'
import { Modal } from '../../components/Modal'
import { CheckCircle2, Printer, ArrowUpDown, DollarSign, Download, ArrowLeft } from 'lucide-react'


export const AdminBillings = () => {
  const navigate = useNavigate()
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [selectedReceipt, setSelectedReceipt] = useState<Bill | null>(null)


  useEffect(() => {
    getAllBills()
      .then(setBills)
      .finally(() => setLoading(false))
  }, [])

  const sortedBills = [...bills].sort((a, b) => {
    const amountA = typeof a.amount === 'string' ? parseFloat(a.amount) : a.amount
    const amountB = typeof b.amount === 'string' ? parseFloat(b.amount) : b.amount
    return sortOrder === 'desc' ? amountB - amountA : amountA - amountB
  })

  if (loading) return <SkeletonCard height="h-64" />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Financial Records</h2>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          >
            <ArrowUpDown size={14}/> {sortOrder === 'desc' ? 'Highest Amount' : 'Lowest Amount'}
          </button>
        </div>
      </div>

      <GlassCard noHover className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Bill ID</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Patient</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Date</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Base Amount</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">GST (18%)</th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {sortedBills.map((bill) => (
                <tr key={bill.bill_id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 text-sm font-bold text-slate-500">#{bill.bill_id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800 dark:text-white">{bill.patient_name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(bill.created_at || '').toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-black text-slate-800 dark:text-white">₹{bill.amount}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{bill.payment_method}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">+₹{bill.tax}</p>
                    <p className="text-[10px] text-slate-400 font-bold">TOTAL: ₹{(Number(bill.amount) + Number(bill.tax)).toFixed(2)}</p>
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-3">
                    <button 
                      onClick={() => setSelectedReceipt(bill)}
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 transition-all"
                      title="View Receipt"
                    >
                      <Printer size={14}/>
                    </button>
                    <StatusPill status={bill.payment_status} />
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Modal isOpen={!!selectedReceipt} onClose={() => setSelectedReceipt(null)} title="System Receipt Copy">
        {selectedReceipt && (
          <div className="space-y-6">
            <div className="text-center py-8 border-b border-dashed border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-2xl font-black text-slate-800 dark:text-white">Admin Record Copy</h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Receipt ID: #REC-{selectedReceipt.bill_id}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Patient Name</span>
                <span className="text-slate-800 dark:text-white font-bold">{selectedReceipt.patient_name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Attending Doctor</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedReceipt.doctor_name || 'Hospital Service'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Date</span>
                <span className="text-slate-800 dark:text-white font-bold">{selectedReceipt.appointment_date || new Date(selectedReceipt.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Base Consultation Fee</span>
                <span className="text-slate-800 dark:text-white font-bold">₹{Number(selectedReceipt.amount).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">GST (18%)</span>

                <span className="text-indigo-500 font-bold">₹{Number(selectedReceipt.tax).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Payment Status</span>
                <span className={selectedReceipt.payment_status === 'Paid' ? 'text-emerald-500 font-black' : 'text-amber-500 font-black'}>{selectedReceipt.payment_status}</span>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tighter">Total Amount</span>
                <span className="text-3xl font-black text-blue-600">₹{(Number(selectedReceipt.amount) + Number(selectedReceipt.tax)).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button 
              onClick={() => window.print()}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02]"
            >
              <Printer size={18}/> Print Record
            </button>
          </div>
        )}
      </Modal>
    </motion.div>

  )
}
