// FILE: src/api.ts
import axios from 'axios'
import type { Patient, Doctor, Appointment, Bill } from './types'

const API_BASE = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE
})

// ==========================================
// REAL API IMPLEMENTATION
// ==========================================

// Patients
export const getPatientById = async (id: number): Promise<Patient> => {
  const { data } = await api.get(`/patients/${id}`)
  return data
}

export const getAllPatients = async (): Promise<Patient[]> => {
  const { data } = await api.get('/patients/')
  return data
}

export const loginPatientByName = async (name: string): Promise<Patient> => {
  const patients = await getAllPatients()
  const p = patients.find(x => x.name.toLowerCase() === name.toLowerCase())
  if (!p) throw new Error('Patient not found')
  return p
}

export const createPatient = async (patientData: any): Promise<Patient> => {
  const { data } = await api.post('/patients/', patientData)
  return data
}

export const updatePatient = async (id: number, patientData: any): Promise<Patient> => {
  const { data } = await api.put(`/patients/${id}`, patientData)
  return data
}

// Doctors
export const getDoctorById = async (id: number): Promise<Doctor> => {
  const { data } = await api.get(`/doctors/${id}`)
  return data
}

export const getAllDoctors = async (): Promise<Doctor[]> => {
  const { data } = await api.get('/doctors/')
  return data
}

export const loginDoctorByName = async (name: string): Promise<Doctor> => {
  const doctors = await getAllDoctors()
  const d = doctors.find(x => x.name.toLowerCase() === name.toLowerCase())
  if (!d) throw new Error('Doctor not found')
  return d
}

export const createDoctor = async (doctorData: any): Promise<Doctor> => {
  const { data } = await api.post('/doctors/', doctorData)
  return data
}

export const updateDoctor = async (id: number, doctorData: any): Promise<Doctor> => {
  const { data } = await api.put(`/doctors/${id}`, doctorData)
  return data
}

export const deletePatient = async (id: number): Promise<void> => {
  await api.delete(`/patients/${id}`)
}

export const deleteDoctor = async (id: number): Promise<void> => {
  await api.delete(`/doctors/${id}`)
}

export const createBill = async (billData: any): Promise<Bill> => {
  const { data } = await api.post('/billing/', billData)
  return data
}

export const payBill = async (id: number): Promise<Bill> => {
  const { data } = await api.patch(`/billing/${id}/pay`)
  return data
}

// Admin
export const loginAdminByName = async (name: string): Promise<any> => {
  // Simple check for project scope
  if (name.toLowerCase() === 'admin') {
    return { admin_id: 1, name: 'Admin User' }
  }
  throw new Error('Admin not found')
}

// Appointments
export const getAllAppointments = async (): Promise<Appointment[]> => {
  const { data } = await api.get('/appointments/')
  return data
}

export const createAppointment = async (appointmentData: any): Promise<Appointment> => {
  const { data } = await api.post('/appointments/', appointmentData)
  return data
}

export const updateAppointmentStatus = async (id: number, status: string): Promise<void> => {
  await api.patch(`/appointments/${id}/status`, { status })
}

// Billing
export const getAllBills = async (): Promise<Bill[]> => {
  const { data } = await api.get('/billing/')
  return data
}
