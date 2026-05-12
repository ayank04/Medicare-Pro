from sqlalchemy import Column, Integer, String, Enum, Text, Date, Time, ForeignKey, Numeric, DateTime, func
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"
    user_id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    password = Column(String(100), nullable=False)  # In a real app, use hashing!
    role = Column(Enum('Admin', 'Doctor', 'Patient'), nullable=False)
    full_name = Column(String(100))

class Patient(Base):
    __tablename__ = "patients"
    patient_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), unique=True)
    name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(Enum('Male', 'Female', 'Other'), nullable=False)
    phone = Column(String(15), nullable=False)
    address = Column(Text)
    blood_group = Column(String(5))
    email = Column(String(100))

    user = relationship("User")
    appointments = relationship("Appointment", back_populates="patient")
    bills = relationship("Billing", back_populates="patient")

class Doctor(Base):
    __tablename__ = "doctors"
    doctor_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), unique=True)
    name = Column(String(100), nullable=False)
    specialization = Column(String(100), nullable=False)
    phone = Column(String(15), nullable=False)
    experience_years = Column(Integer, default=0)
    bio = Column(Text)
    image_url = Column(String(255))

    user = relationship("User")
    appointments = relationship("Appointment", back_populates="doctor")

class Appointment(Base):
    __tablename__ = "appointments"
    appointment_id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.patient_id"), nullable=False)
    doctor_id = Column(Integer, ForeignKey("doctors.doctor_id"), nullable=False)
    appointment_date = Column(Date, nullable=False)
    appointment_time = Column(Time, nullable=False)
    status = Column(Enum('Scheduled', 'Completed', 'Cancelled'), default='Scheduled')
    reason = Column(String(255))

    patient = relationship("Patient", back_populates="appointments")
    doctor = relationship("Doctor", back_populates="appointments")

class Billing(Base):
    __tablename__ = "billing"
    bill_id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.patient_id"), nullable=False)
    appointment_id = Column(Integer, ForeignKey("appointments.appointment_id"), nullable=True)
    amount = Column(Numeric(10, 2), nullable=False)
    tax = Column(Numeric(10, 2), default=0.0)
    payment_status = Column(Enum('Paid', 'Pending'), default='Pending')
    payment_method = Column(Enum('Cash', 'Card', 'UPI', 'Insurance'), default='Cash')
    created_at = Column(DateTime, server_default=func.now())

    patient = relationship("Patient", back_populates="bills")
    appointment = relationship("Appointment")
