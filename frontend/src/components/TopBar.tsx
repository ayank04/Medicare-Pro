// FILE: src/components/TopBar.tsx
import React from 'react'
import { Sun, Moon } from 'lucide-react'

interface Props {
  title: string
  darkMode: boolean
  setDarkMode: (val: boolean) => void
}

const TopBar: React.FC<Props> = ({ title, darkMode, setDarkMode }) => {
  return (
    <header className="h-16 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-b border-white/30 dark:border-white/10 flex items-center justify-between px-6 sticky top-0 z-30">
      <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">{title}</h1>
      
      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-white/50 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-all"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
            AD
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopBar
