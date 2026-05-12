from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from .. import models, database, schemas
from typing import List

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/", response_model=schemas.DashboardStats)
def get_stats(db: Session = Depends(database.get_db)):
    total_patients = db.query(models.Patient).count()
    total_doctors = db.query(models.Doctor).count()
    total_appointments = db.query(models.Appointment).count()
    
    total_revenue = db.query(func.sum(models.Billing.amount)).filter(models.Billing.payment_status == "Paid").scalar() or 0
    pending_bills_count = db.query(models.Billing).filter(models.Billing.payment_status == "Pending").count()
    
    # Recent appointments
    recent_apps_raw = db.query(
        models.Appointment,
        models.Patient.name.label("patient_name"),
        models.Doctor.name.label("doctor_name")
    ).join(models.Patient).join(models.Doctor).order_by(models.Appointment.appointment_id.desc()).limit(5).all()
    
    recent_appointments = []
    for app, p_name, d_name in recent_apps_raw:
        app_dict = app.__dict__
        app_dict["patient_name"] = p_name
        app_dict["doctor_name"] = d_name
        recent_appointments.append(app_dict)

    return {
        "total_patients": total_patients,
        "total_doctors": total_doctors,
        "total_appointments": total_appointments,
        "total_revenue": total_revenue,
        "pending_bills_count": pending_bills_count,
        "recent_appointments": recent_appointments
    }
