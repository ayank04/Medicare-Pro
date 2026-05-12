from pydantic import BaseModel
from datetime import date, time, datetime
from typing import Optional, List
from decimal import Decimal

# User & Auth
class UserBase(BaseModel):
    username: str
    role: str
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    user_id: int
    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    username: str
    password: str
    role: str

# Patient
class PatientBase(BaseModel):
    name: str
    age: int
    gender: str
    phone: str
    address: Optional[str] = None
    blood_group: Optional[str] = None
    email: Optional[str] = None

class PatientCreate(PatientBase):
    username: Optional[str] = None
    password: Optional[str] = None

class PatientResponse(PatientBase):
    patient_id: int
    user_id: Optional[int] = None
    class Config:
        from_attributes = True

# Doctor
class DoctorBase(BaseModel):
    name: str
    specialization: str
    phone: str
    experience_years: Optional[int] = 0
    bio: Optional[str] = None
    image_url: Optional[str] = None

class DoctorResponse(DoctorBase):
    doctor_id: int
    class Config:
        from_attributes = True

# Appointment
class AppointmentBase(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_date: date
    appointment_time: time
    reason: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentResponse(AppointmentBase):
    appointment_id: int
    status: str
    patient_name: Optional[str] = None
    doctor_name: Optional[str] = None
    class Config:
        from_attributes = True

class StatusUpdate(BaseModel):
    status: str

# Billing
class BillingBase(BaseModel):
    patient_id: int
    appointment_id: Optional[int] = None
    amount: Decimal
    tax: Optional[Decimal] = 0.0
    payment_method: Optional[str] = 'Cash'

class BillingCreate(BillingBase):
    pass

class BillingResponse(BillingBase):
    bill_id: int
    payment_status: str
    created_at: datetime
    patient_name: Optional[str] = None
    doctor_name: Optional[str] = None
    appointment_date: Optional[date] = None
    appointment_time: Optional[time] = None
    total_amount: Optional[Decimal] = None
    class Config:
        from_attributes = True

# Dashboard
class DashboardStats(BaseModel):
    total_patients: int
    total_doctors: int
    total_appointments: int
    total_revenue: Decimal
    pending_bills_count: int
    recent_appointments: List[AppointmentResponse]
