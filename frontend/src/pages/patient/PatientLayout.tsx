// FILE: src/pages/patient/PatientLayout.tsx
import React, { useEffect, useState } from 'react'
import { Outlet, useParams, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Stethoscope, Calendar, CreditCard, User } from 'lucide-react'
import { PortalLayout } from '../../components/PortalLayout'
import { SkeletonCard } from '../../components/SkeletonCard'
import { getPatientById } from '../../api'
import type { Patient } from '../../types'

export const PatientLayout = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!patientId) {
      navigate('/')
      return
    }
    setLoading(true)
    getPatientById(parseInt(patientId))
      .then(p => {
        setPatient(p)
        setLoading(false)
      })
      .catch(() => {
        navigate('/')
      })
  }, [patientId, navigate])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-8">
        <SkeletonCard height="h-32" count={3} />
      </div>
    )
  }

  if (!patient) return null

  const navItems = [
    { name: 'Summary', path: `/patient/${patientId}`, icon: LayoutDashboard },
    { name: 'Doctors', path: `/patient/${patientId}/doctors`, icon: Stethoscope },
    { name: 'Book', path: `/patient/${patientId}/book`, icon: Calendar },
    { name: 'Bills', path: `/patient/${patientId}/bills`, icon: CreditCard },
    { name: 'Profile', path: `/patient/${patientId}/profile`, icon: User },
  ]

  return (
    <PortalLayout navItems={navItems} accentColor="teal" userName={patient.name} userRole="Patient">
      <Outlet context={patient} />
    </PortalLayout>
  )
}
