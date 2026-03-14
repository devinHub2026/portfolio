import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const FadeIn = ({ children, delay = 0, yOffset = 50 }: { children: ReactNode; delay?: number; yOffset?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};
