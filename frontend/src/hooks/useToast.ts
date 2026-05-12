// FILE: src/hooks/useToast.ts
import { useState, useCallback } from 'react'
import type { ToastType } from '../types'

export const useToast = () => {
  const [toastMsg, setToastMsg] = useState('')
  const [toastType, setToastType] = useState<ToastType>('success')
  const [visible, setVisible] = useState(false)

  const showToast = useCallback((message: string, type: ToastType) => {
    setToastMsg(message)
    setToastType(type)
    setVisible(true)
    setTimeout(() => setVisible(false), 3000)
  }, [])

  return { toastMsg, toastType, visible, showToast }
}
