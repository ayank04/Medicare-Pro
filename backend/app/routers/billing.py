from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database

router = APIRouter(prefix="/billing", tags=["billing"])

@router.post("/", response_model=schemas.BillingResponse)
def create_bill(bill: schemas.BillingCreate, db: Session = Depends(database.get_db)):
    db_bill = models.Billing(**bill.dict())
    db.add(db_bill)
    db.commit()
    db.refresh(db_bill)
    return db_bill

@router.get("/", response_model=List[schemas.BillingResponse])
def get_bills(db: Session = Depends(database.get_db)):
    results = db.query(
        models.Billing,
        models.Patient.name.label("patient_name"),
        models.Doctor.name.label("doctor_name"),
        models.Appointment.appointment_date,
        models.Appointment.appointment_time
    ).join(models.Patient, models.Billing.patient_id == models.Patient.patient_id)\
     .outerjoin(models.Appointment, models.Billing.appointment_id == models.Appointment.appointment_id)\
     .outerjoin(models.Doctor, models.Appointment.doctor_id == models.Doctor.doctor_id).all()
    
    response = []
    for row in results:
        bill = row[0]
        bill_dict = bill.__dict__
        bill_dict["patient_name"] = row[1]
        bill_dict["doctor_name"] = row[2]
        bill_dict["appointment_date"] = row[3]
        bill_dict["appointment_time"] = row[4]
        response.append(bill_dict)
    return response

@router.patch("/{id}/pay", response_model=schemas.BillingResponse)
def mark_as_paid(id: int, db: Session = Depends(database.get_db)):
    db_bill = db.query(models.Billing).filter(models.Billing.bill_id == id).first()
    if not db_bill:
        raise HTTPException(status_code=404, detail="Bill not found")
    db_bill.payment_status = "Paid"
    db.commit()
    db.refresh(db_bill)
    return db_bill
