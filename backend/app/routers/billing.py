from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models import Bill
from ..schemas import BillCreate, BillResponse, PaymentUpdate

router = APIRouter(prefix="/bills", tags=["Billing"])


@router.get("/", response_model=List[BillResponse])
def get_bills(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    bills = db.query(Bill).offset(skip).limit(limit).all()
    return bills


@router.get("/{bill_id}", response_model=BillResponse)
def get_bill(bill_id: int, db: Session = Depends(get_db)):
    bill = db.query(Bill).filter(Bill.id == bill_id).first()
    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")
    return bill


@router.post("/", response_model=BillResponse)
def create_bill(bill_data: BillCreate, db: Session = Depends(get_db)):
    total = sum(item.amount for item in bill_data.items)
    final = total - bill_data.discount + bill_data.tax

    bill = Bill(
        **bill_data.model_dump(),
        total_amount=total,
        final_amount=final,
        items=[item.model_dump() for item in bill_data.items]
    )
    db.add(bill)
    db.commit()
    db.refresh(bill)
    return bill


@router.put("/{bill_id}/payment", response_model=BillResponse)
def update_payment(bill_id: int, payment_data: PaymentUpdate, db: Session = Depends(get_db)):
    bill = db.query(Bill).filter(Bill.id == bill_id).first()
    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    bill.payment_status = payment_data.payment_status
    if payment_data.payment_method:
        bill.payment_method = payment_data.payment_method

    db.commit()
    db.refresh(bill)
    return bill
