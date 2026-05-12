from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database

router = APIRouter(prefix="/patients", tags=["patients"])

@router.post("/", response_model=schemas.PatientResponse)
def create_patient(patient: schemas.PatientCreate, db: Session = Depends(database.get_db)):
    # Filter out fields like username/password that aren't in the Patient model
    patient_data = patient.dict(exclude={'username', 'password'})
    db_patient = models.Patient(**patient_data)
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    return db_patient

@router.get("/", response_model=List[schemas.PatientResponse])
def get_patients(db: Session = Depends(database.get_db)):
    return db.query(models.Patient).all()

@router.delete("/{id}")
def delete_patient(id: int, db: Session = Depends(database.get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.patient_id == id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    db.delete(db_patient)
    db.commit()
    return {"message": "Patient deleted"}

@router.get("/{id}", response_model=schemas.PatientResponse)
def get_patient(id: int, db: Session = Depends(database.get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.patient_id == id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return db_patient

@router.put("/{id}", response_model=schemas.PatientResponse)
def update_patient(id: int, patient: schemas.PatientBase, db: Session = Depends(database.get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.patient_id == id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    for key, value in patient.dict().items():
        setattr(db_patient, key, value)
    
    db.commit()
    db.refresh(db_patient)
    return db_patient
