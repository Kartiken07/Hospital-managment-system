import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: number | string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, duration = 2, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const numericValue = typeof value === 'string'
      ? parseInt(value.replace(/[^0-9]/g, ''), 10)
      : value;

    if (isNaN(numericValue)) {
      setDisplayValue(0);
      return;
    }

    const startTime = Date.now();
    const endTime = startTime + duration * 1000;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * numericValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  const formatValue = (num: number) => {
    if (typeof value === 'string' && value.includes('$')) {
      return `$${num.toLocaleString()}`;
    }
    if (typeof value === 'string' && value.includes('%')) {
      return `${num}%`;
    }
    if (typeof value === 'string' && value.includes('min')) {
      return `${num} min`;
    }
    if (typeof value === 'string' && value.includes('/')) {
      return value;
    }
    return num.toLocaleString();
  };

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
      animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
      transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
      style={{ perspective: 500, display: 'inline-block' }}
    >
      {formatValue(displayValue)}
    </motion.span>
  );
}
