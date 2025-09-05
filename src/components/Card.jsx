import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes for the card.
 * @param {boolean} [props.animate=false] - Whether to apply Framer Motion animation.
 * @param {number} [props.delay=0] - Delay for animation if animate is true.
 */
function Card({ children, className = '', animate = false, delay = 0 }) {
  const cardClasses = `bg-white rounded-lg shadow-lg p-6 ${className}`;

  const animationProps = animate ? {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: delay },
    whileHover: { scale: 1.02, transition: { duration: 0.2 } },
  } : {};

  return (
    <motion.div className={cardClasses} {...animationProps}>
      {children}
    </motion.div>
  );
}

export default Card;