from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database

router = APIRouter(prefix="/appointments", tags=["appointments"])

@router.post("/", response_model=schemas.AppointmentResponse)
def create_appointment(appointment: schemas.AppointmentCreate, db: Session = Depends(database.get_db)):
    db_app = models.Appointment(**appointment.dict())
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app

@router.get("/", response_model=List[schemas.AppointmentResponse])
def get_appointments(db: Session = Depends(database.get_db)):
    results = db.query(
        models.Appointment,
        models.Patient.name.label("patient_name"),
        models.Doctor.name.label("doctor_name")
    ).join(models.Patient, models.Appointment.patient_id == models.Patient.patient_id)\
     .join(models.Doctor, models.Appointment.doctor_id == models.Doctor.doctor_id).all()
    
    response = []
    for app, p_name, d_name in results:
        app_dict = app.__dict__
        app_dict["patient_name"] = p_name
        app_dict["doctor_name"] = d_name
        response.append(app_dict)
    return response

@router.patch("/{id}/status", response_model=schemas.AppointmentResponse)
def update_status(id: int, status_update: schemas.StatusUpdate, db: Session = Depends(database.get_db)):
    db_app = db.query(models.Appointment).filter(models.Appointment.appointment_id == id).first()
    if not db_app:
        raise HTTPException(status_code=404, detail="Appointment not found")
    db_app.status = status_update.status
    db.commit()
    db.refresh(db_app)
    return db_app
