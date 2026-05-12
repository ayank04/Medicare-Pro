// FILE: src/components/GlassCard.tsx
import React from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } }
}

interface Props {
  children: React.ReactNode
  className?: string
  noHover?: boolean
  style?: React.CSSProperties
}

export const GlassCard = ({ children, className, noHover = false, style }: Props) => {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={noHover ? undefined : { y: -4, transition: { duration: 0.2 } }}
      style={style}
      className={clsx(
        "bg-white/70 backdrop-blur-md border border-white/50 shadow-sm rounded-2xl p-6",
        "dark:bg-slate-900/70 dark:border-white/10",
        className
      )}
    >
      {children}
    </motion.div>
  )
}
