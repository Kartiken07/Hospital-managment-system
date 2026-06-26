import { motion } from 'framer-motion';

interface Brain3DProps {
  size?: number;
  className?: string;
  showPulse?: boolean;
}

export function Brain3D({ size = 200, className = '', showPulse = true }: Brain3DProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 800,
      }}
    >
      {/* Glow effect behind brain */}
      {showPulse && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
            filter: 'blur(30px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* Rotating brain container */}
      <motion.div
        className="absolute inset-0"
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{
          rotateY: [0, 360],
          rotateX: [0, 10, 0, -10, 0],
        }}
        transition={{
          rotateY: {
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          },
          rotateX: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      >
        {/* Brain SVG */}
        <svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          style={{
            filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.5))',
          }}
        >
          <defs>
            <linearGradient id="brainGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="brainGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left hemisphere */}
          <motion.path
            d="M100 30 C60 30, 30 60, 30 100 C30 140, 55 170, 100 170"
            fill="url(#brainGradient1)"
            stroke="#7c3aed"
            strokeWidth="2"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />

          {/* Right hemisphere */}
          <motion.path
            d="M100 30 C140 30, 170 60, 170 100 C170 140, 145 170, 100 170"
            fill="url(#brainGradient2)"
            stroke="#4f46e5"
            strokeWidth="2"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: 'easeInOut', delay: 0.3 }}
          />

          {/* Brain folds - left */}
          <motion.path
            d="M55 60 C70 55, 85 65, 90 80"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
          <motion.path
            d="M40 90 C55 85, 70 95, 80 110"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.7 }}
          />
          <motion.path
            d="M45 120 C60 115, 75 125, 85 140"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.9 }}
          />

          {/* Brain folds - right */}
          <motion.path
            d="M145 60 C130 55, 115 65, 110 80"
            fill="none"
            stroke="#a5b4fc"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
          />
          <motion.path
            d="M160 90 C145 85, 130 95, 120 110"
            fill="none"
            stroke="#a5b4fc"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          />
          <motion.path
            d="M155 120 C140 115, 125 125, 115 140"
            fill="none"
            stroke="#a5b4fc"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1.0 }}
          />

          {/* Center line */}
          <motion.path
            d="M100 35 L100 165"
            fill="none"
            stroke="#ddd6fe"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          />

          {/* Neural nodes - left */}
          {[
            { cx: 65, cy: 70, delay: 1.2 },
            { cx: 50, cy: 100, delay: 1.4 },
            { cx: 60, cy: 135, delay: 1.6 },
          ].map((node, i) => (
            <motion.circle
              key={`left-${i}`}
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill="#fbbf24"
              filter="url(#glow)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                opacity: [0, 1, 0.8],
              }}
              transition={{
                duration: 0.5,
                delay: node.delay,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          ))}

          {/* Neural nodes - right */}
          {[
            { cx: 135, cy: 70, delay: 1.3 },
            { cx: 150, cy: 100, delay: 1.5 },
            { cx: 140, cy: 135, delay: 1.7 },
          ].map((node, i) => (
            <motion.circle
              key={`right-${i}`}
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill="#22d3ee"
              filter="url(#glow)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                opacity: [0, 1, 0.8],
              }}
              transition={{
                duration: 0.5,
                delay: node.delay,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          ))}

          {/* Neural connections */}
          <motion.line
            x1="65" y1="70" x2="135" y2="70"
            stroke="#fbbf24"
            strokeWidth="1"
            strokeDasharray="3 3"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, delay: 2, repeat: Infinity, repeatDelay: 4 }}
          />
          <motion.line
            x1="50" y1="100" x2="150" y2="100"
            stroke="#22d3ee"
            strokeWidth="1"
            strokeDasharray="3 3"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, delay: 2.5, repeat: Infinity, repeatDelay: 4 }}
          />
          <motion.line
            x1="60" y1="135" x2="140" y2="135"
            stroke="#fbbf24"
            strokeWidth="1"
            strokeDasharray="3 3"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, delay: 3, repeat: Infinity, repeatDelay: 4 }}
          />
        </svg>
      </motion.div>

      {/* Floating particles */}
      {showPulse && [...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: i % 2 === 0 ? '#8b5cf6' : '#06b6d4',
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 10 - 5, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
