// FILE: src/components/BentoCard.tsx
import React from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface Props {
  children: React.ReactNode
  className?: string
  colSpan?: 1 | 2 | 3
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } }
}

const BentoCard: React.FC<Props> = ({ children, className, colSpan = 1 }) => {
  const spanClass = {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3'
  }[colSpan]

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={clsx(
        "rounded-2xl overflow-hidden p-5",
        "bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-sm",
        spanClass,
        className
      )}
    >
      {children}
    </motion.div>
  )
}

export default BentoCard
