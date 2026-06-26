import { motion } from 'framer-motion';

export function Logo3D() {
  return (
    <motion.div
      className="relative w-8 h-8 cursor-pointer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ perspective: 500 }}
    >
      <motion.div
        className="w-full h-full bg-blue-600 rounded-lg flex items-center justify-center"
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
