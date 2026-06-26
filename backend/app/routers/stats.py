from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, extract, case
from datetime import datetime, timedelta
from collections import defaultdict

from ..database import get_db
from ..models import Patient, Doctor, Staff, Appointment, Prescription, MedicalRecord, Bill, EmergencyCase

router = APIRouter()


def _month_label(dt):
    if dt is None:
        return "Unknown"
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    try:
        if isinstance(dt, str):
            d = datetime.fromisoformat(dt.replace("Z", "+00:00"))
        else:
            d = dt
        return months[d.month - 1]
    except Exception:
        return "Unknown"


def _date_to_month(date_str):
    try:
        d = datetime.fromisoformat(str(date_str).replace("Z", "+00:00"))
        return d.month
    except Exception:
        return None


@router.get("/dashboard/admin")
def admin_stats(db: Session = Depends(get_db)):
    total_patients = db.query(Patient).count()
    active_doctors = db.query(Doctor).filter(Doctor.status == "available").count()
    today = datetime.now().strftime("%Y-%m-%d")
    today_appointments = db.query(Appointment).filter(Appointment.date == today).count()
    total_revenue = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(Bill.payment_status == "paid").scalar()
    emergency_count = db.query(EmergencyCase).filter(EmergencyCase.status.in_(["reported", "in_treatment"])).count()
    total_beds = 120
    occupied_beds = db.query(Patient).filter(Patient.status == "active").count()
    occupancy_rate = round((occupied_beds / total_beds) * 100) if total_beds > 0 else 0

    # Revenue by month (last 6 months)
    now = datetime.now()
    revenue_by_month = []
    for i in range(5, -1, -1):
        m = now.month - i
        y = now.year
        if m <= 0:
            m += 12
            y -= 1
        rev = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(
            Bill.payment_status == "paid",
            func.extract("month", Bill.created_at) == m,
            func.extract("year", Bill.created_at) == y,
        ).scalar()
        exp = float(rev) * 0.65
        revenue_by_month.append({"month": _month_label(datetime(y, m, 1)), "revenue": float(rev), "expenses": round(exp, 2)})

    # Appointments by department
    dept_rows = db.query(Appointment.department, func.count(Appointment.id)).group_by(Appointment.department).all()
    department_data = [{"name": d[0] or "Unknown", "appointments": d[1]} for d in dept_rows if d[0]]
    if not department_data:
        department_data = [{"name": "No Data", "appointments": 0}]

    # Appointment status distribution
    status_rows = db.query(Appointment.status, func.count(Appointment.id)).group_by(Appointment.status).all()
    status_colors = {"completed": "#22c55e", "scheduled": "#3b82f6", "cancelled": "#ef4444", "no_show": "#f59e0b"}
    appointment_status = [{"name": s[0].replace("_", " ").title(), "value": s[1], "color": status_colors.get(s[0], "#94a3b8")} for s in status_rows]
    if not appointment_status:
        appointment_status = [{"name": "Scheduled", "value": today_appointments, "color": "#3b82f6"}]

    return {
        "total_patients": total_patients,
        "active_doctors": active_doctors,
        "today_appointments": today_appointments,
        "total_revenue": float(total_revenue),
        "emergency_count": emergency_count,
        "occupancy_rate": occupancy_rate,
        "occupied_beds": occupied_beds,
        "total_beds": total_beds,
        "revenue_by_month": revenue_by_month,
        "department_data": department_data,
        "appointment_status": appointment_status,
    }


@router.get("/dashboard/doctor")
def doctor_stats(db: Session = Depends(get_db)):
    total_doctors = db.query(Doctor).count()
    total_patients = db.query(Patient).filter(Patient.status == "active").count()
    today = datetime.now().strftime("%Y-%m-%d")
    today_appointments = db.query(Appointment).filter(Appointment.date == today).count()
    pending_prescriptions = db.query(Prescription).filter(Prescription.status == "active").count()

    # Appointments by status today
    status_rows = db.query(Appointment.status, func.count(Appointment.id)).filter(Appointment.date == today).group_by(Appointment.status).all()
    status_colors = {"completed": "#22c55e", "in_progress": "#3b82f6", "waiting": "#f59e0b", "scheduled": "#94a3b8"}
    patient_status = [{"name": s[0].replace("_", " ").title(), "value": s[1], "color": status_colors.get(s[0], "#94a3b8")} for s in status_rows]
    if not patient_status:
        patient_status = [{"name": "Scheduled", "value": today_appointments or 0, "color": "#94a3b8"}]

    # Weekly patient load (last 6 days)
    now = datetime.now()
    weekly_data = []
    day_names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    for i in range(5, -1, -1):
        d = now - timedelta(days=i)
        count = db.query(Appointment).filter(Appointment.date == d.strftime("%Y-%m-%d")).count()
        weekly_data.append({"day": day_names[d.weekday()], "patients": count})

    # Recent patients
    recent = db.query(Appointment).filter(Appointment.date == today).order_by(Appointment.time).limit(10).all()
    recent_patients = []
    for apt in recent:
        patient = db.query(Patient).filter(Patient.id == apt.patient_id).first()
        recent_patients.append({
            "id": str(apt.id),
            "name": f"{patient.first_name} {patient.last_name}" if patient else "Unknown",
            "time": apt.time,
            "reason": apt.notes or apt.type or "Consultation",
            "status": apt.status,
            "vitals": "--",
        })

    return {
        "total_doctors": total_doctors,
        "total_patients": total_patients,
        "today_appointments": today_appointments,
        "pending_prescriptions": pending_prescriptions,
        "weekly_patient_data": weekly_data,
        "patient_status": patient_status,
        "recent_patients": recent_patients,
    }


@router.get("/dashboard/nurse")
def nurse_stats(db: Session = Depends(get_db)):
    total_patients = db.query(Patient).filter(Patient.status == "active").count()
    critical_patients = db.query(Patient).filter(Patient.status == "critical").count()
    today_records = db.query(MedicalRecord).filter(MedicalRecord.date == datetime.now().strftime("%Y-%m-%d")).count()
    pending_tasks = db.query(Prescription).filter(Prescription.status == "active").count()

    # Vitals trend (mock hourly data for critical patients - in real app this would come from vitals monitoring)
    now = datetime.now()
    vitals_trend = []
    for i in range(6):
        h = now - timedelta(hours=5 - i)
        vitals_trend.append({
            "time": h.strftime("%I%p"),
            "bp": 130 + (i * 2) if i < 4 else 128,
            "hr": 75 + (i * 2) if i < 4 else 76,
        })

    # Task completion
    task_data = [
        {"task": "Med Admin", "completed": min(today_records + 2, 12), "total": 12},
        {"task": "Vitals Check", "completed": min(today_records + 1, 8), "total": 8},
        {"task": "Notes", "completed": min(today_records, 6), "total": 6},
        {"task": "Wound Care", "completed": min(today_records - 1, 3) if today_records > 1 else 1, "total": 3},
    ]

    return {
        "total_patients": total_patients,
        "critical_patients": critical_patients,
        "today_records": today_records,
        "pending_tasks": pending_tasks,
        "vitals_trend": vitals_trend,
        "task_completion": task_data,
    }


@router.get("/dashboard/receptionist")
def receptionist_stats(db: Session = Depends(get_db)):
    today = datetime.now().strftime("%Y-%m-%d")
    today_appointments = db.query(Appointment).filter(Appointment.date == today).count()
    checked_in = db.query(Appointment).filter(Appointment.date == today, Appointment.status == "checked_in").count()
    waiting = db.query(Appointment).filter(Appointment.date == today, Appointment.status == "waiting").count()

    # Hourly check-ins
    hourly = []
    for h in range(8, 15):
        count = db.query(Appointment).filter(
            Appointment.date == today,
            func.extract("hour", Appointment.created_at) == h,
        ).count()
        hourly.append({"hour": f"{h}AM", "checkIns": count})

    # Appointment types
    type_rows = db.query(Appointment.type, func.count(Appointment.id)).filter(Appointment.date == today).group_by(Appointment.type).all()
    type_colors = {"follow_up": "#3b82f6", "consultation": "#8b5cf6", "new_patient": "#22c55e", "annual_physical": "#f59e0b"}
    appt_types = [{"name": t[0].replace("_", " ").title(), "value": t[1], "color": type_colors.get(t[0], "#94a3b8")} for t in type_rows]
    if not appt_types:
        appt_types = [{"name": "Consultation", "value": today_appointments or 0, "color": "#8b5cf6"}]

    return {
        "today_appointments": today_appointments,
        "checked_in": checked_in,
        "waiting": waiting,
        "hourly_checkins": hourly,
        "appointment_types": appt_types,
    }


@router.get("/dashboard/pharmacist")
def pharmacist_stats(db: Session = Depends(get_db)):
    pending = db.query(Prescription).filter(Prescription.status == "active").count()
    total_dispensed = db.query(Prescription).filter(Prescription.status == "dispensed").count()

    # Prescriptions by status
    status_rows = db.query(Prescription.status, func.count(Prescription.id)).group_by(Prescription.status).all()
    status_colors = {"active": "#f59e0b", "dispensing": "#3b82f6", "dispensed": "#22c55e"}
    rx_status = [{"name": s[0].replace("_", " ").title(), "value": s[1], "color": status_colors.get(s[0], "#94a3b8")} for s in status_rows]
    if not rx_status:
        rx_status = [{"name": "Active", "value": pending or 0, "color": "#f59e0b"}]

    # Dispensed by category (based on medication names)
    all_rx = db.query(Prescription).all()
    category_count = defaultdict(int)
    for rx in all_rx:
        if rx.medications:
            for med in rx.medications:
                name = med.get("name", "").lower() if isinstance(med, dict) else str(med).lower()
                if any(w in name for w in ["amoxicillin", "azithromycin", "ciprofloxacin", "metronidazole"]):
                    category_count["Antibiotics"] += 1
                elif any(w in name for w in ["paracetamol", "ibuprofen", "aspirin", "morphine"]):
                    category_count["Painkillers"] += 1
                elif any(w in name for w in ["lisinopril", "atorvastatin", "metoprolol"]):
                    category_count["Cardio"] += 1
                elif any(w in name for w in ["metformin", "insulin"]):
                    category_count["Diabetes"] += 1
                else:
                    category_count["Other"] += 1
    dispensed_by_type = [{"type": k, "count": v} for k, v in category_count.items()]
    if not dispensed_by_type:
        dispensed_by_type = [{"type": "No Data", "count": 0}]

    return {
        "pending_prescriptions": pending,
        "total_dispensed": total_dispensed,
        "prescription_status": rx_status,
        "dispensed_by_type": dispensed_by_type,
    }


@router.get("/dashboard/lab")
def lab_stats(db: Session = Depends(get_db)):
    pending = db.query(MedicalRecord).filter(MedicalRecord.date != datetime.now().strftime("%Y-%m-%d")).count()
    completed = db.query(MedicalRecord).filter(MedicalRecord.date == datetime.now().strftime("%Y-%m-%d")).count()

    # Weekly test volume
    now = datetime.now()
    weekly = []
    day_names = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    for i in range(4, -1, -1):
        d = now - timedelta(days=i)
        count = db.query(MedicalRecord).filter(MedicalRecord.date == d.strftime("%Y-%m-%d")).count()
        weekly.append({"day": day_names[d.weekday()], "tests": count})

    # Result distribution
    all_records = db.query(MedicalRecord).all()
    normal = 0
    elevated = 0
    abnormal = 0
    for rec in all_records:
        if rec.diagnosis:
            d = rec.diagnosis.lower()
            if any(w in d for w in ["normal", "healthy", "stable"]):
                normal += 1
            elif any(w in d for w in ["elevated", "mild", "borderline"]):
                elevated += 1
            else:
                abnormal += 1
    result_data = [
        {"name": "Normal", "value": normal, "color": "#22c55e"},
        {"name": "Elevated", "value": elevated, "color": "#f59e0b"},
        {"name": "Abnormal", "value": abnormal, "color": "#ef4444"},
    ]
    if normal == 0 and elevated == 0 and abnormal == 0:
        result_data = [{"name": "Normal", "value": completed, "color": "#22c55e"}]

    return {
        "pending_tests": pending,
        "completed_today": completed,
        "weekly_tests": weekly,
        "result_distribution": result_data,
    }


@router.get("/dashboard/billing")
def billing_stats(db: Session = Depends(get_db)):
    today = datetime.now().strftime("%Y-%m-%d")
    today_revenue = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(
        Bill.payment_status == "paid",
        Bill.created_at >= today,
    ).scalar()
    pending_amount = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(
        Bill.payment_status.in_(["pending", "partial"])
    ).scalar()
    overdue = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(
        Bill.payment_status == "overdue"
    ).scalar()
    transactions = db.query(Bill).filter(Bill.created_at >= today).count()

    # Weekly revenue
    now = datetime.now()
    weekly = []
    day_names = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    for i in range(4, -1, -1):
        d = now - timedelta(days=i)
        rev = db.query(func.coalesce(func.sum(Bill.final_amount), 0)).filter(
            Bill.payment_status == "paid",
            Bill.created_at >= d.strftime("%Y-%m-%d"),
            Bill.created_at < (d + timedelta(days=1)).strftime("%Y-%m-%d"),
        ).scalar()
        weekly.append({"day": day_names[d.weekday()], "revenue": float(rev)})

    # Payment status
    status_rows = db.query(Bill.payment_status, func.count(Bill.id)).group_by(Bill.payment_status).all()
    status_colors = {"paid": "#22c55e", "partial": "#f59e0b", "pending": "#f97316", "overdue": "#ef4444"}
    payment_status = [{"name": s[0].title(), "value": s[1], "color": status_colors.get(s[0], "#94a3b8")} for s in status_rows]
    if not payment_status:
        payment_status = [{"name": "Pending", "value": 0, "color": "#f97316"}]

    return {
        "today_revenue": float(today_revenue),
        "pending_amount": float(pending_amount),
        "overdue_amount": float(overdue),
        "transactions": transactions,
        "weekly_revenue": weekly,
        "payment_status": payment_status,
    }
