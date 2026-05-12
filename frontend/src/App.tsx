// FILE: src/App.tsx
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { Landing } from './pages/Landing'
import { PatientLayout } from './pages/patient/PatientLayout'
import { PatientHome } from './pages/patient/PatientHome'
import { PatientDoctors } from './pages/patient/PatientDoctors'
import { PatientBook } from './pages/patient/PatientBook'
import { PatientBills } from './pages/patient/PatientBills'
import { PatientProfile } from './pages/patient/PatientProfile'

import { DoctorLayout } from './pages/doctor/DoctorLayout'
import { DoctorHome } from './pages/doctor/DoctorHome'
import { DoctorAppointments } from './pages/doctor/DoctorAppointments'
import { DoctorPatients } from './pages/doctor/DoctorPatients'
import { DoctorProfile } from './pages/doctor/DoctorProfile'

import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminPatients } from './pages/admin/AdminPatients'
import { AdminDoctors } from './pages/admin/AdminDoctors'
import { AdminPatientDetail } from './pages/admin/AdminPatientDetail'
import { AdminDoctorDetail } from './pages/admin/AdminDoctorDetail'
import { AdminAppointments } from './pages/admin/AdminAppointments'
import { AdminBillings } from './pages/admin/AdminBillings'
import { AdminRevenue } from './pages/admin/AdminRevenue'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        {/* Patient Portal */}
        <Route path="/patient/:patientId" element={<PatientLayout />}>
          <Route index element={<PatientHome />} />
          <Route path="doctors" element={<PatientDoctors />} />
          <Route path="book" element={<PatientBook />} />
          <Route path="bills" element={<PatientBills />} />
          <Route path="profile" element={<PatientProfile />} />
        </Route>

        {/* Doctor Portal */}
        <Route path="/doctor/:doctorId" element={<DoctorLayout />}>
          <Route index element={<DoctorHome />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="profile" element={<DoctorProfile />} />
        </Route>

        {/* Admin Portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="patients/:id" element={<AdminPatientDetail />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="doctors/:id" element={<AdminDoctorDetail />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="billings" element={<AdminBillings />} />
          <Route path="revenue" element={<AdminRevenue />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
