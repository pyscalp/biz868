import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card Component
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content inside the card.
 * @param {string} [props.className] - Additional CSS classes.
 */
export default function Card({ children, className = '' }) {
  const cardVariants = {
    offscreen: {
      y: 50,
      opacity: 0
    },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    }
  };

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden p-6 ${className}`}
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
    >
      {children}
    </motion.div>
  );
}