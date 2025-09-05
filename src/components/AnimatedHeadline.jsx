import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.text - The text to animate.
 * @param {string} [props.className=''] - Additional CSS classes for the headline.
 */
function AnimatedHeadline({ text, className = '' }) {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block mr-2" // Add margin for spacing between words
        >
          {word === "" ? "\u00A0" : word} {/* Handle empty string for spaces */}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default AnimatedHeadline;