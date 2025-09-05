import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.src - The image source URL.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.animate=false] - Whether to apply Framer Motion fade-in animation.
 * @param {number} [props.delay=0] - Delay for animation if animate is true.
 */
function LazyImage({ src, alt, className = '', animate = false, delay = 0 }) {
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: delay },
  } : {};

  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy" // Native lazy loading
      className={`w-full h-full object-cover ${className}`}
      {...animationProps}
    />
  );
}

export default LazyImage;