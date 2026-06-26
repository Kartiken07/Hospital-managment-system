import { motion } from 'framer-motion';

export function Hospital3D() {
  return (
    <div className="relative" style={{ perspective: 1000 } as React.CSSProperties}>
      <motion.div
        className="relative w-48 h-48 mx-auto"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: [0, 5, 0, -5, 0],
          rotateX: [0, 2, 0, -2, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg viewBox="0 0 200 200" width={192} height={192}>
          <defs>
            <linearGradient id="buildingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="windowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="buildingGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Ground shadow */}
          <motion.ellipse
            cx="100" cy="175" rx="70" ry="10"
            fill="rgba(0,0,0,0.1)"
            animate={{ rx: [70, 75, 70], ry: [10, 8, 10] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Main building */}
          <motion.rect
            x="40" y="60" width="120" height="115" rx="4"
            fill="url(#buildingGrad)"
            filter="url(#buildingGlow)"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ transformOrigin: '100px 175px' }}
          />

          {/* Cross symbol */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200 }}
            style={{ transformOrigin: '100px 85px' }}
          >
            <rect x="90" y="75" width="20" height="25" rx="2" fill="white" />
            <rect x="83" y="80" width="34" height="12" rx="2" fill="white" />
          </motion.g>

          {/* Windows - Row 1 */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.rect
              key={`w1-${i}`}
              x={50 + i * 22}
              y="110"
              width="12"
              height="14"
              rx="1"
              fill="url(#windowGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}

          {/* Windows - Row 2 */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.rect
              key={`w2-${i}`}
              x={50 + i * 22}
              y="132"
              width="12"
              height="14"
              rx="1"
              fill="url(#windowGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}

          {/* Door */}
          <motion.rect
            x="88" y="148" width="24" height="27" rx="3"
            fill="#1e1b4b"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
            style={{ transformOrigin: '100px 175px' }}
          />
          <motion.circle
            cx="107" cy="162" r="2"
            fill="#fbbf24"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />

          {/* Roof */}
          <motion.polygon
            points="30,60 100,20 170,60"
            fill="#4f46e5"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
          />

          {/* Flag pole */}
          <motion.line
            x1="100" y1="20" x2="100" y2="5"
            stroke="#6366f1"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          />

          {/* Flag */}
          <motion.path
            d="M100 5 L120 10 L100 15"
            fill="#ef4444"
            animate={{ d: ['M100 5 L120 10 L100 15', 'M100 5 L118 12 L100 15', 'M100 5 L120 10 L100 15'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Trees */}
          <motion.circle
            cx="25" cy="155" r="15"
            fill="#10b981"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, type: 'spring' }}
          />
          <motion.rect x="22" y="155" width="6" height="20" fill="#92400e" />

          <motion.circle
            cx="175" cy="155" r="15"
            fill="#10b981"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.7, type: 'spring' }}
          />
          <motion.rect x="172" y="155" width="6" height="20" fill="#92400e" />

          {/* Ambulance */}
          <motion.g
            animate={{ x: [-20, 220] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="0" y="170" width="30" height="15" rx="3" fill="white" />
            <rect x="22" y="173" width="12" height="10" rx="2" fill="#3b82f6" />
            <circle cx="8" cy="187" r="4" fill="#1f2937" />
            <circle cx="25" cy="187" r="4" fill="#1f2937" />
            <motion.rect
              x="10" y="173" width="4" height="6"
              fill="#ef4444"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
