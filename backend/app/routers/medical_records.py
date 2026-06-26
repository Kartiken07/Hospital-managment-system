from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models import MedicalRecord
from ..schemas import MedicalRecordCreate, MedicalRecordResponse

router = APIRouter(prefix="/medical-records", tags=["Medical Records"])


@router.get("/", response_model=List[MedicalRecordResponse])
def get_medical_records(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    records = db.query(MedicalRecord).offset(skip).limit(limit).all()
    return records


@router.get("/{record_id}", response_model=MedicalRecordResponse)
def get_medical_record(record_id: int, db: Session = Depends(get_db)):
    record = db.query(MedicalRecord).filter(MedicalRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Medical record not found")
    return record


@router.post("/", response_model=MedicalRecordResponse)
def create_medical_record(record_data: MedicalRecordCreate, db: Session = Depends(get_db)):
    record = MedicalRecord(
        **record_data.model_dump(),
        vitals=record_data.vitals.model_dump() if record_data.vitals else None
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record
