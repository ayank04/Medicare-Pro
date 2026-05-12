// FILE: src/components/PortalLayout.tsx
import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Moon, Sun, ArrowLeft } from 'lucide-react'
import { clsx } from 'clsx'

interface NavItem {
  name: string
  path: string
  icon: React.ElementType
}

interface Props {
  navItems: NavItem[]
  accentColor: 'teal' | 'violet'
  userName: string
  userRole: string
  children: React.ReactNode
}

export const PortalLayout = ({ navItems, accentColor, userName, userRole, children }: Props) => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('medicare-theme') === 'dark' || 
      (!localStorage.getItem('medicare-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('medicare-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('medicare-theme', 'light')
    }
  }, [darkMode])

  const accentBg = accentColor === 'teal' ? 'bg-teal-600' : 'bg-violet-600'
  const accentLight = accentColor === 'teal' ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300' : 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300'
  const hoverBg = accentColor === 'teal' ? 'hover:bg-teal-50 dark:hover:bg-teal-900/20' : 'hover:bg-violet-50 dark:hover:bg-violet-900/20'

  return (
    <div className={clsx(
      "min-h-screen flex transition-colors duration-300",
      accentColor === 'teal' ? "bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-950 dark:to-teal-950" : "bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-950 dark:to-violet-950"
    )}>
      <motion.div
        animate={{ width: collapsed ? 64 : 224 }}
        className="fixed left-0 top-0 h-screen z-40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-r border-white/40 dark:border-white/10 flex flex-col"
      >
        <div className="p-4 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0", accentLight)}>
                {userName.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
              </div>
              <div className="flex flex-col whitespace-nowrap">
                <span className="text-sm font-bold text-slate-800 dark:text-white truncate">{userName}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">{userRole}</span>
              </div>
            </div>
          )}
          {collapsed && (
            <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mx-auto", accentLight)}>
              {userName.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path.endsWith('/')}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 whitespace-nowrap",
                isActive 
                  ? `${accentBg} text-white shadow-lg` 
                  : `text-slate-500 ${hoverBg}`
              )}
            >
              <item.icon size={20} className="shrink-0" />
              {!collapsed && <span className="font-medium text-sm">{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 mt-auto space-y-2">
          <button
            onClick={() => navigate('/')}
            className={clsx(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-slate-500",
              hoverBg
            )}
          >
            <ArrowLeft size={20} className="shrink-0" />
            {!collapsed && <span className="font-medium text-sm whitespace-nowrap">Back to Home</span>}
          </button>
          
          <div className="flex items-center justify-between px-3 py-2">
            {!collapsed && <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Theme</span>}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
          
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex justify-center p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </motion.div>

      <main className={clsx("flex-1 p-6 transition-all duration-300 min-h-screen", collapsed ? "ml-16" : "ml-56")}>
        {children}
      </main>
    </div>
  )
}
