export type UserRole = 'super_admin' | 'hospital_admin' | 'doctor' | 'nurse' | 'receptionist' | 'lab_technician' | 'pharmacist' | 'billing_staff';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup: string;
  address: string;
  emergencyContact: string;
  insuranceProvider?: string;
  insuranceId?: string;
  registeredAt: string;
  status: 'active' | 'discharged' | 'critical';
}

export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  qualification: string;
  experience: number;
  consultationFee: number;
  availableDays: string[];
  availableSlots: string[];
  rating: number;
  status: 'available' | 'busy' | 'on_leave';
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  shift: 'morning' | 'afternoon' | 'night';
  joiningDate: string;
  salary: number;
  status: 'active' | 'inactive' | 'on_leave';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  department: string;
  type: 'consultation' | 'follow_up' | 'emergency' | 'lab_test';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  medications: Medication[];
  diagnosis: string;
  notes: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  items: BillItem[];
  totalAmount: number;
  discount: number;
  tax: number;
  finalAmount: number;
  paymentMethod: 'cash' | 'card' | 'insurance' | 'upi';
  paymentStatus: 'pending' | 'paid' | 'partial' | 'cancelled';
  dueDate: string;
  createdAt: string;
}

export interface BillItem {
  description: string;
  amount: number;
  category: 'consultation' | 'lab' | 'pharmacy' | 'room' | 'procedure' | 'other';
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  symptoms: string;
  treatment: string;
  notes: string;
  attachments: string[];
  vitals: Vitals;
}

export interface Vitals {
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  weight: number;
  height: number;
  oxygenSaturation: number;
}

export interface EmergencyCase {
  id: string;
  patientId?: string;
  patientName: string;
  phone: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'reported' | 'en_route' | 'arrived' | 'in_treatment' | 'stabilized' | 'referred';
  reportedAt: string;
  assignedDoctor?: string;
  assignedDoctorName?: string;
  notes: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalDoctors: number;
  todayAppointments: number;
  pendingBills: number;
  emergencyCases: number;
  occupancyRate: number;
  revenue: number;
  patientSatisfaction: number;
}
