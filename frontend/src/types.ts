// FILE: src/types.ts

export interface Patient {
  patient_id: number
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  phone: string
  address: string
  blood_group?: string
  email?: string
}

export interface Doctor {
  doctor_id: number
  name: string
  specialization: string
  phone: string
  experience_years?: number
  bio?: string
}

export interface Appointment {
  appointment_id: number
  patient_id: number
  doctor_id: number
  patient_name: string     // joined from backend
  doctor_name: string      // joined from backend
  appointment_date: string // 'YYYY-MM-DD'
  appointment_time: string // 'HH:MM'
  status: 'Scheduled' | 'Completed' | 'Cancelled'
}

export interface Bill {
  bill_id: number
  patient_id: number
  patient_name: string
  amount: number
  tax: number               // Added tax field
  payment_status: 'Paid' | 'Pending'
  payment_method?: string
  created_at: string
  doctor_name?: string      // joined from backend
  appointment_date?: string // joined from backend
  appointment_time?: string // joined from backend
}


export type ToastType = 'success' | 'error'
