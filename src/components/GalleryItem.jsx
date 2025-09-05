import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from './LazyImage';
import { Eye } from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.src - Image source URL.
 * @param {string} props.alt - Alt text for the image.
 * @param {() => void} props.onClick - Click handler for opening lightbox.
 * @param {number} [props.delay=0] - Animation delay.
 */
function GalleryItem({ src, alt, onClick, delay = 0 }) {
  return (
    <motion.div
      className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      onClick={onClick}
    >
      <LazyImage src={src} alt={alt} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" />
      <div className="absolute inset-0 bg-primary bg-opacity-70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Eye size={48} className="text-white" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="font-semibold text-lg">{alt}</h3>
      </div>
    </motion.div>
  );
}

export default GalleryItem;