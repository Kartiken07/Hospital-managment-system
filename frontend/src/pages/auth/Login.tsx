import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Brain3D } from '../../components/animations/Brain3D';
import { Hospital3D } from '../../components/animations/Hospital3D';
import { ParticleField } from '../../components/animations/ParticleField';
import { FloatingIcons } from '../../components/animations/FloatingIcons';
import { MorphingBackground } from '../../components/animations/MorphingBackground';
import { LetterReveal } from '../../components/animations/TextReveal';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

const demoRoles: { label: string; value: UserRole }[] = [
  { label: 'Super Admin', value: 'super_admin' },
  { label: 'Hospital Admin', value: 'hospital_admin' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Nurse', value: 'nurse' },
  { label: 'Receptionist', value: 'receptionist' },
  { label: 'Lab Technician', value: 'lab_technician' },
  { label: 'Pharmacist', value: 'pharmacist' },
  { label: 'Billing Staff', value: 'billing_staff' },
];

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('hospital_admin');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email || 'admin@medicare.com', password, selectedRole);
      navigate('/');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <MorphingBackground />
      <ParticleField />
      <FloatingIcons />

      <div className="w-full max-w-5xl relative z-10 flex items-center gap-12">
        {/* Left side - Hero */}
        <motion.div
          className="hidden lg:flex flex-col items-center flex-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <motion.div
            className="mb-8"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Brain3D size={180} showPulse={true} />
          </motion.div>

          <Hospital3D />

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <LetterReveal
              text="MediCare HMS"
              className="text-4xl font-bold text-white mb-2"
              delay={0.8}
            />
            <motion.p
              className="text-purple-300 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              AI-Powered Hospital Management
            </motion.p>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            className="flex gap-8 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            {[
              { value: '10K+', label: 'Patients' },
              { value: '500+', label: 'Doctors' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 + i * 0.2 }}
              >
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-purple-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Login Form */}
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 50, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
          style={{ perspective: 1000 } as React.CSSProperties}
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
            {/* Mobile logo */}
            <div className="lg:hidden flex justify-center mb-6">
              <Brain3D size={100} showPulse={true} />
            </div>

            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <p className="text-purple-300 mt-1">Sign in to your account</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm font-medium text-purple-200 mb-1">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@medicare.com"
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <label className="block text-sm font-medium text-purple-200 mb-1">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <label className="block text-sm font-medium text-purple-200 mb-1">Login as Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                >
                  {demoRoles.map((role) => (
                    <option key={role.value} value={role.value} className="bg-slate-800">{role.label}</option>
                  ))}
                </select>
              </motion.div>

              <motion.div
                className="flex items-center justify-between text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-purple-400 bg-white/10 text-purple-500" />
                  <span className="text-purple-200">Remember me</span>
                </label>
                <a href="#" className="text-purple-400 hover:text-white transition-colors">Forgot password?</a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <Button
                  type="submit"
                  loading={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 py-3"
                >
                  Sign In
                </Button>
              </motion.div>
            </form>

            <motion.p
              className="text-center text-sm text-purple-300 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Don't have an account?{' '}
              <a href="/register" className="text-white hover:text-purple-200 font-medium transition-colors">Sign up</a>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
