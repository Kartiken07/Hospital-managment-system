import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -10, scale: 0.98 }}
      animate={{ opacity: 1, rotateX: 0, scale: 1 }}
      exit={{ opacity: 0, rotateX: 10, scale: 0.98 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' } as React.CSSProperties}
    >
      {children}
    </motion.div>
  );
}
