"""Seed the database with sample data for demo purposes."""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database import engine, SessionLocal, Base
from app.models import Patient, Doctor, Staff, Appointment, Prescription, MedicalRecord, Bill, EmergencyCase
from datetime import datetime, timedelta
import json

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# Clear existing data
for table in reversed(Base.metadata.sorted_tables):
    db.execute(table.delete())
db.commit()

# --- Doctors ---
doctors = [
    Doctor(first_name="Sarah", last_name="Wilson", email="sarah@medicare.com", phone="+1 555-1001",
           specialization="Cardiologist", department="Cardiology", qualification="MD, FACC", experience=12,
           consultation_fee=250, available_days=["Mon", "Tue", "Wed", "Thu", "Fri"],
           available_slots=["09:00", "09:30", "10:00", "10:30", "11:00", "14:00", "14:30"], rating=4.8, status="available"),
    Doctor(first_name="Michael", last_name="Chen", email="michael@medicare.com", phone="+1 555-1002",
           specialization="Neurologist", department="Neurology", qualification="MD, PhD", experience=15,
           consultation_fee=300, available_days=["Mon", "Wed", "Fri"],
           available_slots=["08:00", "08:30", "09:00", "09:30", "10:00"], rating=4.6, status="available"),
    Doctor(first_name="Lisa", last_name="Park", email="lisa@medicare.com", phone="+1 555-1003",
           specialization="Orthopedic Surgeon", department="Orthopedics", qualification="MD, FAAOS", experience=10,
           consultation_fee=275, available_days=["Tue", "Thu", "Sat"],
           available_slots=["09:00", "10:00", "11:00", "14:00"], rating=4.7, status="available"),
    Doctor(first_name="James", last_name="Brown", email="james@medicare.com", phone="+1 555-1004",
           specialization="Pediatrician", department="Pediatrics", qualification="MD, FAAP", experience=8,
           consultation_fee=200, available_days=["Mon", "Tue", "Wed", "Thu", "Fri"],
           available_slots=["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00"], rating=4.9, status="available"),
    Doctor(first_name="Priya", last_name="Sharma", email="priya@medicare.com", phone="+1 555-1005",
           specialization="Dermatologist", department="Dermatology", qualification="MD", experience=6,
           consultation_fee=225, available_days=["Mon", "Wed", "Fri"],
           available_slots=["09:00", "09:30", "10:00", "10:30", "11:00"], rating=4.5, status="available"),
]
db.add_all(doctors)
db.commit()

# --- Patients ---
patients = [
    Patient(first_name="John", last_name="Smith", email="john@email.com", phone="+1 555-2001",
            date_of_birth="1985-03-15", gender="male", blood_group="O+", address="123 Main St",
            emergency_contact="+1 555-9001", insurance_provider="BlueCross", insurance_id="BC-12345", status="active"),
    Patient(first_name="Emily", last_name="Davis", email="emily@email.com", phone="+1 555-2002",
            date_of_birth="1992-07-22", gender="female", blood_group="A+", address="456 Oak Ave",
            emergency_contact="+1 555-9002", insurance_provider="Aetna", insurance_id="AE-67890", status="active"),
    Patient(first_name="Robert", last_name="Johnson", email="robert@email.com", phone="+1 555-2003",
            date_of_birth="1978-11-08", gender="male", blood_group="B-", address="789 Pine Rd",
            emergency_contact="+1 555-9003", insurance_provider="UnitedHealth", insurance_id="UH-11223", status="active"),
    Patient(first_name="Maria", last_name="Garcia", email="maria@email.com", phone="+1 555-2004",
            date_of_birth="1990-05-30", gender="female", blood_group="AB+", address="321 Elm St",
            emergency_contact="+1 555-9004", insurance_provider=None, insurance_id=None, status="critical"),
    Patient(first_name="David", last_name="Wilson", email="david@email.com", phone="+1 555-2005",
            date_of_birth="1965-01-12", gender="male", blood_group="O-", address="654 Maple Dr",
            emergency_contact="+1 555-9005", insurance_provider="Cigna", insurance_id="CG-44556", status="active"),
    Patient(first_name="Sarah", last_name="Lee", email="sarah.lee@email.com", phone="+1 555-2006",
            date_of_birth="1988-09-18", gender="female", blood_group="A-", address="987 Cedar Ln",
            emergency_contact="+1 555-9006", insurance_provider="BlueCross", insurance_id="BC-77889", status="active"),
    Patient(first_name="Michael", last_name="Brown", email="michael.b@email.com", phone="+1 555-2007",
            date_of_birth="1972-04-25", gender="male", blood_group="B+", address="147 Birch Way",
            emergency_contact="+1 555-9007", insurance_provider="Aetna", insurance_id="AE-99001", status="active"),
    Patient(first_name="Lisa", last_name="Anderson", email="lisa.a@email.com", phone="+1 555-2008",
            date_of_birth="1995-12-03", gender="female", blood_group="O+", address="258 Walnut St",
            emergency_contact="+1 555-9008", insurance_provider=None, insurance_id=None, status="active"),
]
db.add_all(patients)
db.commit()

# --- Staff ---
staff_members = [
    Staff(first_name="Alice", last_name="Thompson", email="alice@medicare.com", phone="+1 555-3001",
          role="nurse", department="ICU", shift="morning", joining_date="2023-06-15", salary=55000, status="active"),
    Staff(first_name="Bob", last_name="Martinez", email="bob@medicare.com", phone="+1 555-3002",
          role="receptionist", department="Front Desk", shift="morning", joining_date="2023-08-20", salary=42000, status="active"),
    Staff(first_name="Carol", last_name="Lee", email="carol@medicare.com", phone="+1 555-3003",
          role="lab_technician", department="Laboratory", shift="afternoon", joining_date="2024-01-10", salary=48000, status="active"),
    Staff(first_name="Dan", last_name="Kim", email="dan@medicare.com", phone="+1 555-3004",
          role="pharmacist", department="Pharmacy", shift="morning", joining_date="2023-03-05", salary=62000, status="active"),
    Staff(first_name="Eva", last_name="Nelson", email="eva@medicare.com", phone="+1 555-3005",
          role="nurse", department="Emergency", shift="night", joining_date="2022-11-25", salary=58000, status="active"),
    Staff(first_name="Frank", last_name="Clark", email="frank@medicare.com", phone="+1 555-3006",
          role="billing_staff", department="Billing", shift="morning", joining_date="2024-02-14", salary=45000, status="active"),
]
db.add_all(staff_members)
db.commit()

# --- Appointments ---
today = datetime.now()
apt_data = [
    ("2026-06-26", "09:00", "Cardiology", "follow_up", "completed", "Follow-up for hypertension"),
    ("2026-06-26", "09:30", "Neurology", "consultation", "completed", "Migraine evaluation"),
    ("2026-06-26", "10:00", "Orthopedics", "consultation", "in_progress", "Back pain consultation"),
    ("2026-06-26", "10:30", "Pediatrics", "follow_up", "waiting", "Diabetes management"),
    ("2026-06-26", "11:00", "Dermatology", "consultation", "waiting", "Skin rash evaluation"),
    ("2026-06-26", "14:00", "Cardiology", "annual_physical", "scheduled", "Annual physical"),
    ("2026-06-26", "14:30", "Neurology", "follow_up", "scheduled", "Post-treatment review"),
    ("2026-06-26", "15:00", "Orthopedics", "consultation", "scheduled", "Knee pain assessment"),
    ("2026-06-25", "09:00", "Cardiology", "follow_up", "completed", "BP check"),
    ("2026-06-25", "10:00", "Pediatrics", "consultation", "completed", "Child wellness visit"),
    ("2026-06-25", "11:00", "Dermatology", "consultation", "cancelled", "Acne treatment"),
    ("2026-06-24", "09:30", "Neurology", "follow_up", "completed", "Epilepsy follow-up"),
    ("2026-06-24", "14:00", "Cardiology", "consultation", "completed", "Chest pain evaluation"),
]
appointments = []
for i, (date, time, dept, typ, status, notes) in enumerate(apt_data):
    apt = Appointment(
        patient_id=(i % len(patients)) + 1,
        doctor_id=(i % len(doctors)) + 1,
        date=date, time=time, department=dept, type=typ, status=status, notes=notes,
    )
    appointments.append(apt)
db.add_all(appointments)
db.commit()

# --- Prescriptions ---
prescriptions = [
    Prescription(patient_id=1, doctor_id=1, date="2026-06-26", diagnosis="Hypertension",
                 medications=[{"name": "Lisinopril 10mg", "dosage": "10mg", "frequency": "Once daily", "duration": "3 months", "instructions": "Take in morning"}],
                 notes="Monitor BP weekly", status="active"),
    Prescription(patient_id=2, doctor_id=2, date="2026-06-26", diagnosis="Migraine",
                 medications=[{"name": "Sumatriptan 50mg", "dosage": "50mg", "frequency": "As needed", "duration": "1 month", "instructions": "Take at onset of migraine"}],
                 notes="Avoid triggers", status="active"),
    Prescription(patient_id=3, doctor_id=3, date="2026-06-26", diagnosis="Lower back pain",
                 medications=[{"name": "Ibuprofen 400mg", "dosage": "400mg", "frequency": "Three times daily", "duration": "2 weeks", "instructions": "Take with food"},
                              {"name": "Cyclobenzaprine 5mg", "dosage": "5mg", "frequency": "At bedtime", "duration": "1 week", "instructions": "May cause drowsiness"}],
                 notes="Physical therapy recommended", status="active"),
    Prescription(patient_id=4, doctor_id=4, date="2026-06-25", diagnosis="Type 2 Diabetes",
                 medications=[{"name": "Metformin 500mg", "dosage": "500mg", "frequency": "Twice daily", "duration": "6 months", "instructions": "Take with meals"}],
                 notes="Check HbA1c in 3 months", status="dispensed"),
    Prescription(patient_id=5, doctor_id=1, date="2026-06-25", diagnosis="High cholesterol",
                 medications=[{"name": "Atorvastatin 20mg", "dosage": "20mg", "frequency": "Once daily at bedtime", "duration": "6 months", "instructions": ""}],
                 notes="Diet and exercise", status="dispensed"),
    Prescription(patient_id=6, doctor_id=5, date="2026-06-24", diagnosis="Allergic rhinitis",
                 medications=[{"name": "Cetirizine 10mg", "dosage": "10mg", "frequency": "Once daily", "duration": "1 month", "instructions": "Take in morning"}],
                 notes="", status="dispensed"),
]
db.add_all(prescriptions)
db.commit()

# --- Medical Records ---
records = [
    MedicalRecord(patient_id=1, doctor_id=1, date="2026-06-26", diagnosis="Hypertension - Stage 1",
                  symptoms="None detected during routine check", treatment="Lisinopril 10mg prescribed",
                  notes="Patient compliant with medication", vitals={"blood_pressure": "138/88", "heart_rate": 78, "temperature": 98.6, "oxygen_saturation": 97}),
    MedicalRecord(patient_id=2, doctor_id=2, date="2026-06-26", diagnosis="Migraine without aura",
                  symptoms="Throbbing headache, light sensitivity, nausea", treatment="Sumatriptan prescribed",
                  notes="Keep migraine diary", vitals={"blood_pressure": "120/78", "heart_rate": 72, "temperature": 98.4, "oxygen_saturation": 99}),
    MedicalRecord(patient_id=3, doctor_id=3, date="2026-06-26", diagnosis="Lumbar strain",
                  symptoms="Lower back pain, stiffness", treatment="Ibuprofen + Cyclobenzaprine, physical therapy",
                  notes="Avoid heavy lifting", vitals={"blood_pressure": "130/85", "heart_rate": 75, "temperature": 98.5, "oxygen_saturation": 98}),
    MedicalRecord(patient_id=4, doctor_id=4, date="2026-06-25", diagnosis="Type 2 Diabetes Mellitus",
                  symptoms="Elevated fasting glucose", treatment="Metformin 500mg started",
                  notes="HbA1c: 7.2%", vitals={"blood_pressure": "142/92", "heart_rate": 82, "temperature": 99.1, "oxygen_saturation": 96}),
    MedicalRecord(patient_id=5, doctor_id=1, date="2026-06-25", diagnosis="Hyperlipidemia",
                  symptoms="None", treatment="Atorvastatin 20mg prescribed",
                  notes="LDL: 165 mg/dL", vitals={"blood_pressure": "125/80", "heart_rate": 70, "temperature": 98.6, "oxygen_saturation": 99}),
    MedicalRecord(patient_id=6, doctor_id=5, date="2026-06-24", diagnosis="Allergic Rhinitis",
                  symptoms="Sneezing, runny nose, itchy eyes", treatment="Cetirizine 10mg",
                  notes="Seasonal allergies", vitals={"blood_pressure": "118/72", "heart_rate": 68, "temperature": 98.4, "oxygen_saturation": 99}),
    MedicalRecord(patient_id=7, doctor_id=4, date="2026-06-24", diagnosis="Normal wellness check",
                  symptoms="None", treatment="No treatment needed",
                  notes="All vitals normal", vitals={"blood_pressure": "122/76", "heart_rate": 72, "temperature": 98.6, "oxygen_saturation": 98}),
    MedicalRecord(patient_id=1, doctor_id=1, date="2026-06-20", diagnosis="Mild hypertension",
                  symptoms="Occasional headache", treatment="Lifestyle modifications recommended",
                  notes="Reduce salt intake", vitals={"blood_pressure": "140/90", "heart_rate": 80, "temperature": 98.6, "oxygen_saturation": 97}),
]
db.add_all(records)
db.commit()

# --- Bills ---
bills = [
    Bill(patient_id=1, items=[{"description": "Consultation - Cardiology", "amount": 250, "category": "consultation"},
                              {"description": "ECG", "amount": 150, "category": "diagnostic"}],
         total_amount=400, discount=0, tax=32, final_amount=432, payment_method="insurance",
         payment_status="paid", due_date="2026-07-01"),
    Bill(patient_id=2, items=[{"description": "Consultation - Neurology", "amount": 300, "category": "consultation"},
                              {"description": "MRI Brain", "amount": 800, "category": "diagnostic"}],
         total_amount=1100, discount=100, tax=80, final_amount=1080, payment_method="card",
         payment_status="paid", due_date="2026-07-01"),
    Bill(patient_id=3, items=[{"description": "Consultation - Orthopedics", "amount": 275, "category": "consultation"},
                              {"description": "X-Ray Lumbar", "amount": 200, "category": "diagnostic"}],
         total_amount=475, discount=0, tax=38, final_amount=513, payment_method="upi",
         payment_status="pending", due_date="2026-07-05"),
    Bill(patient_id=4, items=[{"description": "Consultation - Pediatrics", "amount": 200, "category": "consultation"},
                              {"description": "Blood Panel", "amount": 150, "category": "diagnostic"}],
         total_amount=350, discount=50, tax=24, final_amount=324, payment_method="cash",
         payment_status="partial", due_date="2026-07-03"),
    Bill(patient_id=5, items=[{"description": "Consultation - Cardiology", "amount": 250, "category": "consultation"},
                              {"description": "Lipid Panel", "amount": 120, "category": "diagnostic"}],
         total_amount=370, discount=0, tax=29.60, final_amount=399.60, payment_method="insurance",
         payment_status="paid", due_date="2026-07-01"),
    Bill(patient_id=6, items=[{"description": "Consultation - Dermatology", "amount": 225, "category": "consultation"}],
         total_amount=225, discount=0, tax=18, final_amount=243, payment_method="card",
         payment_status="paid", due_date="2026-07-01"),
    Bill(patient_id=7, items=[{"description": "Consultation - General", "amount": 150, "category": "consultation"},
                              {"description": "Full Body Checkup", "amount": 500, "category": "diagnostic"}],
         total_amount=650, discount=50, tax=48, final_amount=648, payment_method="insurance",
         payment_status="pending", due_date="2026-07-10"),
    Bill(patient_id=8, items=[{"description": "Emergency Visit", "amount": 400, "category": "emergency"},
                              {"description": "IV Medication", "amount": 150, "category": "medication"}],
         total_amount=550, discount=0, tax=44, final_amount=594, payment_method="cash",
         payment_status="overdue", due_date="2026-06-20"),
]
db.add_all(bills)
db.commit()

# --- Emergency Cases ---
emergencies = [
    EmergencyCase(patient_name="Critical Case #1234", phone="+1 555-5001",
                  description="Chest pain, difficulty breathing", severity="critical",
                  status="in_treatment", assigned_doctor_id=1, notes="ECG ordered"),
    EmergencyCase(patient_name="Trauma Alert #1233", phone="+1 555-5002",
                  description="Motor vehicle accident - multiple injuries", severity="high",
                  status="in_treatment", assigned_doctor_id=3, notes="CT scan pending"),
    EmergencyCase(patient_name="Walk-in #1235", phone="+1 555-5003",
                  description="High fever and dehydration", severity="medium",
                  status="reported", notes="IV fluids started"),
]
db.add_all(emergencies)
db.commit()

db.close()
print("Database seeded successfully!")
print(f"  - {len(doctors)} doctors")
print(f"  - {len(patients)} patients")
print(f"  - {len(staff_members)} staff")
print(f"  - {len(appointments)} appointments")
print(f"  - {len(prescriptions)} prescriptions")
print(f"  - {len(records)} medical records")
print(f"  - {len(bills)} bills")
print(f"  - {len(emergencies)} emergency cases")
