import { motion } from 'framer-motion';

export function Spinner3D() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative" style={{ perspective: 200 } as React.CSSProperties}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 rounded-full border-4 border-transparent"
            style={{
              borderTopColor: ['#3b82f6', '#8b5cf6', '#06b6d4'][i],
              borderRightColor: ['#3b82f6', '#8b5cf6', '#06b6d4'][i],
            }}
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
              rotateZ: [0, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.3,
            }}
          />
        ))}
        <motion.div
          className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-30"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  );
}
