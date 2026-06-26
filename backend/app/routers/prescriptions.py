from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models import Prescription
from ..schemas import PrescriptionCreate, PrescriptionResponse

router = APIRouter(prefix="/prescriptions", tags=["Prescriptions"])


@router.get("/", response_model=List[PrescriptionResponse])
def get_prescriptions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    prescriptions = db.query(Prescription).offset(skip).limit(limit).all()
    return prescriptions


@router.get("/{prescription_id}", response_model=PrescriptionResponse)
def get_prescription(prescription_id: int, db: Session = Depends(get_db)):
    prescription = db.query(Prescription).filter(Prescription.id == prescription_id).first()
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return prescription


@router.post("/", response_model=PrescriptionResponse)
def create_prescription(prescription_data: PrescriptionCreate, db: Session = Depends(get_db)):
    prescription = Prescription(
        **prescription_data.model_dump(),
        medications=[m.model_dump() for m in prescription_data.medications]
    )
    db.add(prescription)
    db.commit()
    db.refresh(prescription)
    return prescription
