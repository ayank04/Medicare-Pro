// FILE: src/components/Toast.tsx
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import type { ToastType } from '../types'

interface Props {
  message: string
  type: ToastType
  visible: boolean
}

export const Toast = ({ message, type, visible }: Props) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 80, opacity: 0 }}
          style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999 }}
          className={clsx(
            "rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
            type === 'success' ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
          )}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
