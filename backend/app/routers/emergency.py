from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models import EmergencyCase
from ..schemas import EmergencyCreate, EmergencyUpdate, EmergencyResponse

router = APIRouter(prefix="/emergency", tags=["Emergency"])


@router.get("/", response_model=List[EmergencyResponse])
def get_emergency_cases(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    cases = db.query(EmergencyCase).offset(skip).limit(limit).all()
    return cases


@router.get("/{case_id}", response_model=EmergencyResponse)
def get_emergency_case(case_id: int, db: Session = Depends(get_db)):
    case = db.query(EmergencyCase).filter(EmergencyCase.id == case_id).first()
    if not case:
        raise HTTPException(status_code=404, detail="Emergency case not found")
    return case


@router.post("/", response_model=EmergencyResponse)
def create_emergency_case(case_data: EmergencyCreate, db: Session = Depends(get_db)):
    case = EmergencyCase(**case_data.model_dump())
    db.add(case)
    db.commit()
    db.refresh(case)
    return case


@router.put("/{case_id}", response_model=EmergencyResponse)
def update_emergency_case(case_id: int, update_data: EmergencyUpdate, db: Session = Depends(get_db)):
    case = db.query(EmergencyCase).filter(EmergencyCase.id == case_id).first()
    if not case:
        raise HTTPException(status_code=404, detail="Emergency case not found")

    for key, value in update_data.model_dump(exclude_unset=True).items():
        setattr(case, key, value)

    db.commit()
    db.refresh(case)
    return case
