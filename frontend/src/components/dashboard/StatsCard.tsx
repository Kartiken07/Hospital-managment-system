import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../animations/AnimatedCounter';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  iconColor?: string;
  children?: ReactNode;
}

export function StatsCard({ title, value, icon: Icon, change, changeType = 'neutral', iconColor = 'bg-blue-500' }: StatsCardProps) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-900 rounded-xl shadow-sm dark:shadow-gray-900/50 border border-gray-100 dark:border-gray-800 p-6 cursor-pointer transition-colors"
      whileHover={{
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
        y: -4,
        rotateX: 2,
        rotateY: -2,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <AnimatedCounter value={value} className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1 block" />
          {change && (
            <p className={`text-xs mt-2 ${
              changeType === 'positive' ? 'text-green-600 dark:text-green-400' :
              changeType === 'negative' ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {change}
            </p>
          )}
        </div>
        <motion.div
          className={`p-3 rounded-lg ${iconColor}`}
          whileHover={{ scale: 1.1, rotateZ: 10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Icon size={24} className="text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
}
