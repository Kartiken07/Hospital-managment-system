from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models import Staff
from ..schemas import StaffCreate, StaffResponse

router = APIRouter(prefix="/staff", tags=["Staff"])


@router.get("/", response_model=List[StaffResponse])
def get_staff(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    staff = db.query(Staff).offset(skip).limit(limit).all()
    return staff


@router.get("/{staff_id}", response_model=StaffResponse)
def get_staff_member(staff_id: int, db: Session = Depends(get_db)):
    member = db.query(Staff).filter(Staff.id == staff_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Staff member not found")
    return member


@router.post("/", response_model=StaffResponse)
def create_staff(staff_data: StaffCreate, db: Session = Depends(get_db)):
    member = Staff(**staff_data.model_dump())
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.put("/{staff_id}", response_model=StaffResponse)
def update_staff(staff_id: int, staff_data: StaffCreate, db: Session = Depends(get_db)):
    member = db.query(Staff).filter(Staff.id == staff_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Staff member not found")

    for key, value in staff_data.model_dump(exclude_unset=True).items():
        setattr(member, key, value)

    db.commit()
    db.refresh(member)
    return member


@router.delete("/{staff_id}")
def delete_staff(staff_id: int, db: Session = Depends(get_db)):
    member = db.query(Staff).filter(Staff.id == staff_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Staff member not found")

    db.delete(member)
    db.commit()
    return {"message": "Staff member deleted successfully"}
