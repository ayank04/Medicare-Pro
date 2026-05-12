// FILE: src/pages/Landing.tsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Stethoscope, Users, Shield, Heart, Activity, 
  ArrowRight, CheckCircle2, ChevronRight, Menu, X, 
  Database, Zap, Lock, Sun, Moon
} from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { Toast } from '../components/Toast'
import { useToast } from '../hooks/useToast'
import { loginPatientByName, loginDoctorByName, loginAdminByName, createPatient } from '../api'

// --- Components ---

const Navbar = ({ onLoginClick }: { onLoginClick: () => void }) => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'))

  const toggleDark = () => {
    const newDark = !isDark
    setIsDark(newDark)
    if (newDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white/20 dark:border-white/10 px-6 py-3 rounded-2xl shadow-lg shadow-black/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
            <Heart size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-800 dark:text-white">MediCare<span className="text-blue-600">Pro</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#stats" className="hover:text-blue-600 transition-colors">Statistics</a>
          
          <button 
            onClick={toggleDark}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:scale-110 transition-all"
          >
            {isDark ? <Sun size={20} fill="currentColor"/> : <Moon size={20} fill="currentColor"/>}
          </button>

          <button 
            onClick={onLoginClick}
            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/10"
          >
            Access Portal
          </button>
        </div>
        <button className="md:hidden text-slate-800 dark:text-white"><Menu size={24}/></button>
      </div>
    </motion.nav>
  )
}

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="relative pt-32 pb-20 px-6 overflow-hidden">
    {/* Abstract Background Shapes */}
    <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
    <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-400/20 rounded-full blur-[120px] -z-10"></div>

    <div className="max-w-7xl mx-auto text-center space-y-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100 dark:border-blue-800"
      >
        <Zap size={14}/> Next-Gen Healthcare Management
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tight leading-[0.9]"
      >
        Your Hospital, <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">Reimagined.</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto text-lg text-slate-500 font-medium leading-relaxed"
      >
        Streamline patient care, doctor schedules, and hospital billing with our state-of-the-art DBMS-integrated platform.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
      >
        <button 
          onClick={onCtaClick}
          className="group relative bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-600/40 hover:scale-105 active:scale-95 transition-all overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </motion.div>
    </div>
  </section>
)

const FeatureGrid = () => (
  <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white">Powerful Features</h2>
      <p className="text-slate-500 font-medium max-w-xl mx-auto text-sm uppercase tracking-widest">Everything you need to run a modern medical facility</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { icon: Users, title: 'Patient Portal', desc: 'Secure medical history, appointment booking, and instant bill payment.', color: 'blue' },
        { icon: Stethoscope, title: 'Doctor Dashboard', desc: 'Advanced schedule management and patient roster tracking.', color: 'violet' },
        { icon: Database, title: 'DBMS Integrated', desc: 'Robust MySQL backend ensuring data integrity and fast queries.', color: 'emerald' },
        { icon: Shield, title: 'Role-Based Access', desc: 'Secure environment for Admins, Doctors, and Patients.', color: 'amber' },
        { icon: Activity, title: 'Real-time Stats', desc: 'Live hospital revenue and appointment analytics.', color: 'rose' },
        { icon: Lock, title: 'Security First', desc: 'Encrypted transactions and sensitive data protection.', color: 'indigo' },
      ].map((f, i) => (
        <motion.div 
          key={i} 
          whileHover={{ y: -8 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <GlassCard noHover className="h-full space-y-4 p-8 border-t-4" style={{ borderColor: `var(--tw-color-${f.color}-500)` }}>
            <div className={`w-12 h-12 rounded-2xl bg-${f.color}-100 dark:bg-${f.color}-900/30 text-${f.color}-600 flex items-center justify-center`}>
              <f.icon size={24} />
            </div>
            <h4 className="text-xl font-bold text-slate-800 dark:text-white">{f.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </section>
)

// --- Main Page ---

export const Landing = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'patient' | 'doctor' | 'admin'>('patient')
  const [isRegistering, setIsRegistering] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const { toastMsg, toastType, visible, showToast } = useToast()

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Male', phone: '', address: ''
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const name = (e.currentTarget as any).name.value
    if (!name) return

    setLoading(true)
    try {
      if (activeTab === 'patient') {
        const p = await loginPatientByName(name)
        navigate(`/patient/${p.patient_id}`)
      } else if (activeTab === 'doctor') {
        const d = await loginDoctorByName(name)
        navigate(`/doctor/${d.doctor_id}`)
      } else {
        await loginAdminByName(name)
        navigate('/admin')
      }
    } catch (err) {
      showToast('Login failed. Please check the name.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const p = await createPatient({ ...formData, age: parseInt(formData.age) })
      showToast('Registration successful!', 'success')
      navigate(`/patient/${p.patient_id}`)
    } catch (err) {
      showToast('Registration failed.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors selection:bg-blue-100 selection:text-blue-900">
      <Toast message={toastMsg} type={toastType} visible={visible} />
      
      <Navbar onLoginClick={() => setShowLoginModal(true)} />

      <main>
        <Hero onCtaClick={() => setShowLoginModal(true)} />
        <FeatureGrid />
        
        {/* Statistics Section */}
        <section id="stats" className="py-20 px-6 bg-slate-900 text-white overflow-hidden relative">
           <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
             {[
               { val: '10k+', label: 'Patients Treated' },
               { val: '500+', label: 'Medical Staff' },
               { val: '24/7', label: 'Availability' },
               { val: '99%', label: 'Satisfaction' },
             ].map((s, i) => (
               <div key={i} className="space-y-2">
                 <p className="text-4xl md:text-6xl font-black">{s.val}</p>
                 <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{s.label}</p>
               </div>
             ))}
           </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-200 dark:border-white/5 text-center text-sm text-slate-500 font-medium">
        <p>© 2024 MediCare Pro Hospital Management System. All rights reserved.</p>
      </footer>

      {/* Login Modal Overlay */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-md" onClick={() => setShowLoginModal(false)}></div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md relative z-10"
            >
              <GlassCard noHover className="p-8 shadow-2xl shadow-black/20">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-slate-800 dark:text-white">Portal Access</h2>
                  <button onClick={() => setShowLoginModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                </div>

                {/* Role Tabs */}
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-8">
                  {['patient', 'doctor', 'admin'].map((role) => (
                    <button
                      key={role}
                      onClick={() => { setActiveTab(role as any); setIsRegistering(false); }}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all capitalize ${
                        activeTab === role 
                        ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' 
                        : 'text-slate-500'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {!isRegistering ? (
                    <motion.form 
                      key="login"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      onSubmit={handleLogin} 
                      className="space-y-6"
                    >
                      <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Enter Full Name</label>
                        <div className="relative">
                          <input 
                            name="name"
                            type="text" 
                            required
                            placeholder={activeTab === 'admin' ? 'admin' : activeTab === 'doctor' ? 'e.g. Dr. Sarah Smith' : 'e.g. John Doe'}
                            className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                          />
                        </div>
                      </div>
                      
                      <button 
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                      >
                        {loading ? 'Authenticating...' : `Login as ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
                        {!loading && <ArrowRight size={18}/>}
                      </button>

                      {activeTab === 'patient' && (
                        <p className="text-center text-xs text-slate-500 font-medium">
                          New here? <button type="button" onClick={() => setIsRegistering(true)} className="text-blue-600 font-bold hover:underline">Create an account</button>
                        </p>
                      )}
                    </motion.form>
                  ) : (
                    <motion.form 
                      key="register"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      onSubmit={handleRegister} 
                      className="space-y-4"
                    >
                      <input 
                        type="text" required placeholder="Full Name" 
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-2 text-sm outline-none"
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          type="number" required placeholder="Age" 
                          className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-2 text-sm outline-none"
                          value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})}
                        />
                        <select 
                          className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-2 text-sm outline-none"
                          value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}
                        >
                          <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                      </div>
                      <input 
                        type="text" required placeholder="Phone Number" 
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-2 text-sm outline-none"
                        value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                      <textarea 
                        required placeholder="Address" rows={2}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 px-4 py-2 text-sm outline-none"
                        value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
                      />
                      <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-all">Create Account & Login</button>
                      <button type="button" onClick={() => setIsRegistering(false)} className="w-full text-xs text-slate-500 font-bold hover:underline">Back to Login</button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
