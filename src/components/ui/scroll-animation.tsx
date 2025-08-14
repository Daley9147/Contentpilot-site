'use client';

import { motion, MotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollAnimationProps extends MotionProps {
  children: ReactNode;
  delay?: number;
}

export function ScrollAnimation({ children, delay = 0, ...rest }: ScrollAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
