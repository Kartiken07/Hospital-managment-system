import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, Users, Stethoscope, UserCog, Calendar, Pill,
  CreditCard, FileText, AlertTriangle, Bot, Menu, X, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Logo3D } from '../animations/Logo3D';

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number }>;
  roles?: string[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Patients', path: '/patients', icon: Users, roles: ['super_admin', 'hospital_admin', 'doctor', 'nurse', 'receptionist'] },
  { label: 'Doctors', path: '/doctors', icon: Stethoscope, roles: ['super_admin', 'hospital_admin', 'receptionist'] },
  { label: 'Staff', path: '/staff', icon: UserCog, roles: ['super_admin', 'hospital_admin'] },
  { label: 'Appointments', path: '/appointments', icon: Calendar, roles: ['super_admin', 'hospital_admin', 'doctor', 'receptionist'] },
  { label: 'Prescriptions', path: '/prescriptions', icon: Pill, roles: ['super_admin', 'hospital_admin', 'doctor', 'pharmacist'] },
  { label: 'Billing', path: '/billing', icon: CreditCard, roles: ['super_admin', 'hospital_admin', 'billing_staff'] },
  { label: 'Medical Records', path: '/records', icon: FileText, roles: ['super_admin', 'hospital_admin', 'doctor', 'nurse'] },
  { label: 'Emergency', path: '/emergency', icon: AlertTriangle, roles: ['super_admin', 'hospital_admin', 'doctor', 'nurse'] },
  { label: 'AI Assistant', path: '/ai-assistant', icon: Bot, roles: ['super_admin', 'hospital_admin', 'doctor', 'nurse', 'pharmacist', 'lab_technician', 'billing_staff'] },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const filteredItems = navItems.filter(item =>
    !item.roles || item.roles.includes(user?.role || '')
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 transition-colors"
      >
        <Menu size={20} className="text-gray-900 dark:text-gray-100" />
      </button>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`fixed left-0 top-0 z-40 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-64'} ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between px-4 h-16 border-b border-gray-100 dark:border-gray-800">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <Logo3D />
              <span className="font-bold text-gray-900 dark:text-gray-100">MediCare HMS</span>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} className="hidden lg:block p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors">
            <ChevronDown size={18} className={`transform transition-transform text-gray-600 dark:text-gray-400 ${collapsed ? '-rotate-90' : 'rotate-0'}`} />
          </button>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors">
            <X size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {filteredItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, type: 'spring', stiffness: 200 }}
              >
                <NavLink
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                  } ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon size={20} />
                  </motion.div>
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </motion.div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
