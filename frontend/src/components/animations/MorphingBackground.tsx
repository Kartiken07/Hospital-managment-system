import { motion } from 'framer-motion';

export function MorphingBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Large morphing blob 1 */}
      <motion.div
        className="absolute -top-40 -left-40 w-[600px] h-[600px]"
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          filter: 'blur(60px)',
        }}
        animate={{
          borderRadius: [
            '30% 70% 70% 30% / 30% 30% 70% 70%',
            '70% 30% 30% 70% / 70% 70% 30% 30%',
            '30% 70% 70% 30% / 30% 30% 70% 70%',
          ],
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Large morphing blob 2 */}
      <motion.div
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px]"
        style={{
          background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(16, 185, 129, 0.1) 100%)',
          borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
          filter: 'blur(60px)',
        }}
        animate={{
          borderRadius: [
            '70% 30% 30% 70% / 70% 70% 30% 30%',
            '30% 70% 70% 30% / 30% 30% 70% 70%',
            '70% 30% 30% 70% / 70% 70% 30% 30%',
          ],
          rotate: [0, -180, -360],
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Medium morphing blob */}
      <motion.div
        className="absolute top-1/3 left-1/3 w-[400px] h-[400px]"
        style={{
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(168, 85, 247, 0.08) 100%)',
          borderRadius: '50% 50% 50% 50% / 50% 50% 50% 50%',
          filter: 'blur(80px)',
        }}
        animate={{
          borderRadius: [
            '50% 50% 50% 50% / 50% 50% 50% 50%',
            '30% 70% 70% 30% / 30% 30% 70% 70%',
            '50% 50% 50% 50% / 50% 50% 50% 50%',
          ],
          rotate: [0, 90, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top',
        }}
      />
    </div>
  );
}
