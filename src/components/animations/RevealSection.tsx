import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { fadeInUp } from '@/utils/motion';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
}

export function RevealSection({ children, className = '' }: RevealSectionProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px', amount: 0.3 }}
      variants={fadeInUp}
    >
      {children}
    </motion.div>
  );
}
