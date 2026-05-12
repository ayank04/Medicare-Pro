// FILE: src/pages/admin/AdminLayout.tsx
import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Users, Stethoscope, Calendar, CreditCard, TrendingUp } from 'lucide-react'
import { PortalLayout } from '../../components/PortalLayout'

export const AdminLayout = () => {
  // Since we are mocking admin without an ID constraint, we just assume they are logged in if they reach here
  // In a real app we'd check auth state
  const navigate = useNavigate()

  const navItems = [
    { name: 'Dashboard', path: `/admin`, icon: LayoutDashboard },
    { name: 'Patients', path: `/admin/patients`, icon: Users },
    { name: 'Doctors', path: `/admin/doctors`, icon: Stethoscope },
    { name: 'Appointments', path: `/admin/appointments`, icon: Calendar },
    { name: 'Billings', path: `/admin/billings`, icon: CreditCard },
    { name: 'Revenue', path: `/admin/revenue`, icon: TrendingUp },
  ]

  return (
    <PortalLayout navItems={navItems} accentColor="violet" userName="System Admin" userRole="Administrator">
      <Outlet />
    </PortalLayout>
  )
}
