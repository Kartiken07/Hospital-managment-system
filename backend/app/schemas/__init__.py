from pydantic import BaseModel, EmailStr
from typing import Optional, List, Any
from datetime import datetime


# Auth Schemas
class UserCreate(BaseModel):
    email: str
    password: str
    name: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    role: str
    is_active: bool

    class Config:
        from_attributes = True


# Patient Schemas
class PatientCreate(BaseModel):
    first_name: str
    last_name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    address: Optional[str] = None
    emergency_contact: Optional[str] = None
    insurance_provider: Optional[str] = None
    insurance_id: Optional[str] = None

class PatientResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: Optional[str]
    phone: Optional[str]
    date_of_birth: Optional[str]
    gender: Optional[str]
    blood_group: Optional[str]
    address: Optional[str]
    emergency_contact: Optional[str]
    insurance_provider: Optional[str]
    insurance_id: Optional[str]
    status: str
    registered_at: Optional[datetime]

    class Config:
        from_attributes = True


# Doctor Schemas
class DoctorCreate(BaseModel):
    first_name: str
    last_name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    specialization: str
    department: str
    qualification: Optional[str] = None
    experience: Optional[int] = None
    consultation_fee: Optional[float] = None
    available_days: Optional[List[str]] = None
    available_slots: Optional[List[str]] = None

class DoctorResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: Optional[str]
    phone: Optional[str]
    specialization: str
    department: str
    qualification: Optional[str]
    experience: Optional[int]
    consultation_fee: Optional[float]
    available_days: Optional[List[str]]
    available_slots: Optional[List[str]]
    rating: float
    status: str

    class Config:
        from_attributes = True


# Staff Schemas
class StaffCreate(BaseModel):
    first_name: str
    last_name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    role: str
    department: str
    shift: Optional[str] = None
    joining_date: Optional[str] = None
    salary: Optional[float] = None

class StaffResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: Optional[str]
    phone: Optional[str]
    role: str
    department: str
    shift: Optional[str]
    joining_date: Optional[str]
    salary: Optional[float]
    status: str

    class Config:
        from_attributes = True


# Appointment Schemas
class AppointmentCreate(BaseModel):
    patient_id: int
    doctor_id: int
    date: str
    time: str
    department: Optional[str] = None
    type: Optional[str] = "consultation"
    notes: Optional[str] = None

class AppointmentUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    date: str
    time: str
    department: Optional[str]
    type: str
    status: str
    notes: Optional[str]

    class Config:
        from_attributes = True


# Prescription Schemas
class MedicationSchema(BaseModel):
    name: str
    dosage: str
    frequency: str
    duration: str
    instructions: Optional[str] = None

class PrescriptionCreate(BaseModel):
    patient_id: int
    doctor_id: int
    date: str
    diagnosis: Optional[str] = None
    medications: List[MedicationSchema]
    notes: Optional[str] = None

class PrescriptionResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    date: str
    diagnosis: Optional[str]
    medications: List[Any]
    notes: Optional[str]
    status: str

    class Config:
        from_attributes = True


# Medical Record Schemas
class VitalsSchema(BaseModel):
    blood_pressure: Optional[str] = None
    heart_rate: Optional[int] = None
    temperature: Optional[float] = None
    weight: Optional[float] = None
    height: Optional[float] = None
    oxygen_saturation: Optional[int] = None

class MedicalRecordCreate(BaseModel):
    patient_id: int
    doctor_id: int
    date: str
    diagnosis: Optional[str] = None
    symptoms: Optional[str] = None
    treatment: Optional[str] = None
    notes: Optional[str] = None
    attachments: Optional[List[str]] = None
    vitals: Optional[VitalsSchema] = None

class MedicalRecordResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    date: str
    diagnosis: Optional[str]
    symptoms: Optional[str]
    treatment: Optional[str]
    notes: Optional[str]
    attachments: Optional[List[str]]
    vitals: Optional[Any]

    class Config:
        from_attributes = True


# Bill Schemas
class BillItemSchema(BaseModel):
    description: str
    amount: float
    category: str

class BillCreate(BaseModel):
    patient_id: int
    items: List[BillItemSchema]
    discount: Optional[float] = 0
    tax: Optional[float] = 0
    payment_method: Optional[str] = "cash"
    due_date: Optional[str] = None

class PaymentUpdate(BaseModel):
    payment_status: str
    payment_method: Optional[str] = None

class BillResponse(BaseModel):
    id: int
    patient_id: int
    items: List[Any]
    total_amount: float
    discount: float
    tax: float
    final_amount: float
    payment_method: Optional[str]
    payment_status: str
    due_date: Optional[str]

    class Config:
        from_attributes = True


# Emergency Schemas
class EmergencyCreate(BaseModel):
    patient_name: str
    phone: Optional[str] = None
    description: Optional[str] = None
    severity: str = "medium"
    assigned_doctor_id: Optional[int] = None
    notes: Optional[str] = None

class EmergencyUpdate(BaseModel):
    status: Optional[str] = None
    severity: Optional[str] = None
    assigned_doctor_id: Optional[int] = None
    notes: Optional[str] = None

class EmergencyResponse(BaseModel):
    id: int
    patient_name: str
    phone: Optional[str]
    description: Optional[str]
    severity: str
    status: str
    assigned_doctor_id: Optional[int]
    notes: Optional[str]
    reported_at: Optional[datetime]

    class Config:
        from_attributes = True
