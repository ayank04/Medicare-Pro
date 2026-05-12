// FILE: src/components/Sidebar.tsx
import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, Users, Stethoscope, 
  Calendar, Receipt, Cross, ChevronLeft, ChevronRight 
} from 'lucide-react'
import { clsx } from 'clsx'

interface Props {
  collapsed: boolean
  setCollapsed: (val: boolean) => void
}

const Sidebar: React.FC<Props> = ({ collapsed, setCollapsed }) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Doctors', path: '/doctors', icon: Stethoscope },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Billing', path: '/billing', icon: Receipt },
  ]

  return (
    <motion.div
      animate={{ width: collapsed ? 64 : 240 }}
      className="h-screen bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-r border-white/40 dark:border-white/10 flex flex-col z-40 fixed left-0 top-0"
    >
      <div className="p-4 flex items-center gap-3">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Cross className="text-white" size={20} />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-slate-800 dark:text-white">MediCare Pro</span>
        )}
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
              isActive 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "text-slate-500 hover:bg-white/50 dark:hover:bg-white/10"
            )}
          >
            <item.icon size={20} />
            {!collapsed && <span className="font-medium text-sm">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </motion.div>
  )
}

export default Sidebar
