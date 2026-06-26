import { motion } from 'framer-motion';

interface GlowEffectProps {
  color?: string;
  size?: number;
}

export function GlowEffect({ color = '#3b82f6', size = 200 }: GlowEffectProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
        filter: 'blur(40px)',
      }}
      animate={{
        x: [0, 20, -20, 0],
        y: [0, -20, 20, 0],
        scale: [1, 1.1, 0.9, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
