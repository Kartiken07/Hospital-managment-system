import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function TextReveal({ text, className = '', delay = 0, staggerDelay = 0.05 }: TextRevealProps) {
  const words = text.split(' ');

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <motion.div
        className="flex flex-wrap"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: staggerDelay,
              delayChildren: delay,
            },
          },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="mr-2 inline-block"
            variants={{
              hidden: {
                y: 100,
                rotateX: -90,
                opacity: 0,
              },
              visible: {
                y: 0,
                rotateX: 0,
                opacity: 1,
                transition: {
                  type: 'spring',
                  damping: 12,
                  stiffness: 100,
                },
              },
            }}
            style={{ perspective: 500, transformStyle: 'preserve-3d' } as React.CSSProperties}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

interface LetterRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function LetterReveal({ text, className = '', delay = 0 }: LetterRevealProps) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <motion.div
        className="flex"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.03,
              delayChildren: delay,
            },
          },
        }}
      >
        {text.split('').map((letter, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              hidden: {
                y: 50,
                rotateZ: -10,
                opacity: 0,
              },
              visible: {
                y: 0,
                rotateZ: 0,
                opacity: 1,
                transition: {
                  type: 'spring',
                  damping: 10,
                  stiffness: 150,
                },
              },
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
