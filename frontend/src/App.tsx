import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { PageTransition } from './components/animations/PageTransition';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Dashboard } from './pages/Dashboard';
import { PatientsList } from './pages/patients/PatientsList';
import { DoctorsList } from './pages/doctors/DoctorsList';
import { StaffList } from './pages/staff/StaffList';
import { AppointmentsList } from './pages/appointments/AppointmentsList';
import { PrescriptionsList } from './pages/prescriptions/PrescriptionsList';
import { BillingList } from './pages/billing/BillingList';
import { MedicalRecords } from './pages/records/MedicalRecords';
import { EmergencyCases } from './pages/emergency/EmergencyCases';
import { AIAssistant } from './pages/ai-assistant/AIAssistant';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/" element={<ProtectedRoute><PageTransition><Dashboard /></PageTransition></ProtectedRoute>} />
        <Route path="/patients" element={<ProtectedRoute><PageTransition><PatientsList /></PageTransition></ProtectedRoute>} />
        <Route path="/doctors" element={<ProtectedRoute><PageTransition><DoctorsList /></PageTransition></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute><PageTransition><StaffList /></PageTransition></ProtectedRoute>} />
        <Route path="/appointments" element={<ProtectedRoute><PageTransition><AppointmentsList /></PageTransition></ProtectedRoute>} />
        <Route path="/prescriptions" element={<ProtectedRoute><PageTransition><PrescriptionsList /></PageTransition></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><PageTransition><BillingList /></PageTransition></ProtectedRoute>} />
        <Route path="/records" element={<ProtectedRoute><PageTransition><MedicalRecords /></PageTransition></ProtectedRoute>} />
        <Route path="/emergency" element={<ProtectedRoute><PageTransition><EmergencyCases /></PageTransition></ProtectedRoute>} />
        <Route path="/ai-assistant" element={<ProtectedRoute><PageTransition><AIAssistant /></PageTransition></ProtectedRoute>} />
      </Routes>
    </AnimatePresence>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
