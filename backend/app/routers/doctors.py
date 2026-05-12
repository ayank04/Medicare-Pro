from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database

router = APIRouter(prefix="/doctors", tags=["doctors"])

@router.get("/", response_model=List[schemas.DoctorResponse])
def get_doctors(db: Session = Depends(database.get_db)):
    return db.query(models.Doctor).all()

@router.get("/{id}", response_model=schemas.DoctorResponse)
def get_doctor(id: int, db: Session = Depends(database.get_db)):
    db_doctor = db.query(models.Doctor).filter(models.Doctor.doctor_id == id).first()
    if not db_doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return db_doctor

@router.post("/", response_model=schemas.DoctorResponse)
def create_doctor(doctor: schemas.DoctorBase, db: Session = Depends(database.get_db)):
    db_doctor = models.Doctor(**doctor.dict())
    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)
    return db_doctor

@router.put("/{id}", response_model=schemas.DoctorResponse)
def update_doctor(id: int, doctor: schemas.DoctorBase, db: Session = Depends(database.get_db)):
    db_doctor = db.query(models.Doctor).filter(models.Doctor.doctor_id == id).first()
    if not db_doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    for key, value in doctor.dict().items():
        setattr(db_doctor, key, value)
    
    db.commit()
    db.refresh(db_doctor)
    return db_doctor

@router.delete("/{id}")
def delete_doctor(id: int, db: Session = Depends(database.get_db)):
    db_doctor = db.query(models.Doctor).filter(models.Doctor.doctor_id == id).first()
    if not db_doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    db.delete(db_doctor)
    db.commit()
    return {"message": "Doctor deleted"}
