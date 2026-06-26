import { useAuth } from '../context/AuthContext';
import { DoctorDashboard } from './dashboards/DoctorDashboard';
import { NurseDashboard } from './dashboards/NurseDashboard';
import { ReceptionistDashboard } from './dashboards/ReceptionistDashboard';
import { LabTechDashboard } from './dashboards/LabTechDashboard';
import { PharmacistDashboard } from './dashboards/PharmacistDashboard';
import { BillingDashboard } from './dashboards/BillingDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';

export function Dashboard() {
  const { user } = useAuth();

  switch (user?.role) {
    case 'doctor':
      return <DoctorDashboard />;
    case 'nurse':
      return <NurseDashboard />;
    case 'receptionist':
      return <ReceptionistDashboard />;
    case 'lab_technician':
      return <LabTechDashboard />;
    case 'pharmacist':
      return <PharmacistDashboard />;
    case 'billing_staff':
      return <BillingDashboard />;
    case 'super_admin':
    case 'hospital_admin':
    default:
      return <AdminDashboard />;
  }
}
