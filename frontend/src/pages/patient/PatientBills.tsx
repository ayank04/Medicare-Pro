// FILE: src/pages/patient/PatientBills.tsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext, useNavigate } from 'react-router-dom'
import { Modal } from '../../components/Modal'
import { Toast } from '../../components/Toast'
import { useToast } from '../../hooks/useToast'
import { GlassCard } from '../../components/GlassCard'
import { StatusPill } from '../../components/StatusPill'
import { SkeletonCard } from '../../components/SkeletonCard'
import { getAllBills, payBill } from '../../api'
import type { Patient, Bill } from '../../types'
import { Printer, CreditCard, CheckCircle2, ArrowLeft } from 'lucide-react'

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export const PatientBills = () => {
  const patient = useOutletContext<Patient>()
  const navigate = useNavigate()
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)
  const { toastMsg, toastType, visible, showToast } = useToast()
  
  const [selectedReceipt, setSelectedReceipt] = useState<Bill | null>(null)

  const loadData = () => {
    getAllBills()
      .then(data => setBills(data.filter(b => b.patient_id === patient.patient_id).reverse()))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadData() }, [patient.patient_id])

  const handlePay = async (id: number) => {
    try {
      await payBill(id)
      showToast('Payment successful!', 'success')
      loadData()
    } catch {
      showToast('Payment failed — please try again', 'error')
    }
  }

  if (loading) return <SkeletonCard height="h-64" />

  const totalBilled = bills.reduce((acc, b) => acc + (Number(b.amount) + Number(b.tax)), 0)
  const amountPaid = bills.filter(b => b.payment_status === 'Paid').reduce((acc, b) => acc + (Number(b.amount) + Number(b.tax)), 0)
  const outstanding = bills.filter(b => b.payment_status === 'Pending').reduce((acc, b) => acc + (Number(b.amount) + Number(b.tax)), 0)


  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-6">
      <Toast message={toastMsg} type={toastType} visible={visible} />
      <button 
        onClick={() => navigate(`/patient/${patient.patient_id}`)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors text-sm font-bold mb-4"
      >
        <ArrowLeft size={16}/> Back to Dashboard
      </button>
      <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Billing & Payments</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard noHover>
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Total billed</span>
          <span className="text-4xl font-bold text-slate-800 dark:text-white">₹{totalBilled.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
        </GlassCard>
        <GlassCard noHover>
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Amount paid</span>
          <span className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">₹{amountPaid.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
        </GlassCard>
        <GlassCard noHover>
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Outstanding</span>
          <span className="text-4xl font-bold text-rose-600 dark:text-rose-400">₹{outstanding.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
        </GlassCard>
      </div>

      <GlassCard noHover>
        <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-4">Transaction History</h3>
        {bills.length === 0 ? (
          <p className="text-sm text-slate-500">No bills found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Bill #</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Date</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Amount</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Status</th>
                  <th className="py-2 text-xs font-semibold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {bills.map(bill => (
                  <tr key={bill.bill_id} className="group">
                    <td className="py-4 text-sm font-medium text-slate-800 dark:text-slate-200">#{bill.bill_id}</td>
                    <td className="py-4 text-sm text-slate-600 dark:text-slate-400">
                      {new Date(bill.created_at || new Date()).toLocaleDateString()}
                    </td>
                    <td className="py-4 text-sm font-black text-slate-800 dark:text-white">
                      ₹{(Number(bill.amount) + Number(bill.tax)).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                    </td>

                    <td className="py-4"><StatusPill status={bill.payment_status} /></td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => setSelectedReceipt(bill)}
                          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Printer size={14}/>
                        </button>
                        {bill.payment_status === 'Pending' && (
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handlePay(bill.bill_id)}
                            className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg shadow-emerald-600/20"
                          >
                            Pay Now
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      <Modal isOpen={!!selectedReceipt} onClose={() => setSelectedReceipt(null)} title="Digital Receipt">
        {selectedReceipt && (
          <div className="space-y-6">
            <div className="text-center py-8 border-b border-dashed border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-2xl font-black text-slate-800 dark:text-white">Payment Receipt</h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Receipt ID: #REC-{selectedReceipt.bill_id}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Patient Name</span>
                <span className="text-slate-800 dark:text-white font-bold">{patient.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Attending Doctor</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedReceipt.doctor_name || 'Hospital Service'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Consultation Date</span>
                <span className="text-slate-800 dark:text-white font-bold">{selectedReceipt.appointment_date || new Date(selectedReceipt.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Appointment Time</span>
                <span className="text-slate-800 dark:text-white font-bold">{selectedReceipt.appointment_time || '--:--'}</span>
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

            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-center">
              <p className="text-[10px] text-slate-400 font-bold leading-relaxed">
                This is a computer-generated receipt for consultation services provided by MediCare Pro Hospital. For any discrepancies, please contact support.
              </p>
            </div>

            <button 
              onClick={() => window.print()}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02]"
            >
              <Printer size={18}/> Print Receipt
            </button>
          </div>
        )}
      </Modal>
    </motion.div>
  )
}
