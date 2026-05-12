// FILE: src/pages/doctor/DoctorLayout.tsx
import React, { useEffect, useState } from 'react'
import { Outlet, useParams, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Calendar, Users, User } from 'lucide-react'
import { PortalLayout } from '../../components/PortalLayout'
import { SkeletonCard } from '../../components/SkeletonCard'
import { getDoctorById } from '../../api'
import type { Doctor } from '../../types'

export const DoctorLayout = () => {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!doctorId) {
      navigate('/')
      return
    }
    setLoading(true)
    getDoctorById(parseInt(doctorId))
      .then(d => {
        setDoctor(d)
        setLoading(false)
      })
      .catch(() => {
        navigate('/')
      })
  }, [doctorId, navigate])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-8">
        <SkeletonCard height="h-32" count={3} />
      </div>
    )
  }

  if (!doctor) return null

  const navItems = [
    { name: 'Overview', path: `/doctor/${doctorId}`, icon: LayoutDashboard },
    { name: 'Appointments', path: `/doctor/${doctorId}/appointments`, icon: Calendar },
    { name: 'My Patients', path: `/doctor/${doctorId}/patients`, icon: Users },
    { name: 'Profile', path: `/doctor/${doctorId}/profile`, icon: User },
  ]

  return (
    <PortalLayout navItems={navItems} accentColor="violet" userName={doctor.name} userRole="Specialist">
      <Outlet context={doctor} />
    </PortalLayout>
  )
}
