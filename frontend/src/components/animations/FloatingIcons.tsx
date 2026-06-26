import { motion } from 'framer-motion';
import { 
  Heart, Brain, Stethoscope, Pill, Syringe, Thermometer, 
  Activity, Shield, Microscope, Dna, HeartPulse, ScanEye
} from 'lucide-react';

const icons = [
  { Icon: Heart, color: '#ef4444', delay: 0 },
  { Icon: Brain, color: '#8b5cf6', delay: 0.5 },
  { Icon: Stethoscope, color: '#3b82f6', delay: 1 },
  { Icon: Pill, color: '#10b981', delay: 1.5 },
  { Icon: Syringe, color: '#f59e0b', delay: 2 },
  { Icon: Thermometer, color: '#ec4899', delay: 2.5 },
  { Icon: Activity, color: '#06b6d4', delay: 3 },
  { Icon: Shield, color: '#6366f1', delay: 3.5 },
  { Icon: Microscope, color: '#14b8a6', delay: 4 },
  { Icon: Dna, color: '#f97316', delay: 4.5 },
  { Icon: HeartPulse, color: '#e11d48', delay: 5 },
  { Icon: ScanEye, color: '#7c3aed', delay: 5.5 },
];

export function FloatingIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map(({ Icon, color, delay }, index) => {
        const angle = (index / icons.length) * Math.PI * 2;
        const radius = 300 + Math.random() * 200;
        const startX = Math.cos(angle) * radius;
        const startY = Math.sin(angle) * radius;

        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: `calc(50% + ${startX}px)`,
              top: `calc(50% + ${startY}px)`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.3, 0.15, 0.3, 0],
              scale: [0, 1, 0.8, 1, 0],
              x: [0, 30, -20, 10, 0],
              y: [0, -40, 20, -10, 0],
              rotateZ: [0, 10, -5, 15, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
          >
            <Icon
              size={24 + Math.random() * 16}
              color={color}
              style={{
                filter: `drop-shadow(0 0 10px ${color})`,
              }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
