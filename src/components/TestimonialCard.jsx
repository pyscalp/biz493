import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} props.title - The author's title/company.
 * @param {number} [props.delay=0] - Animation delay.
 */
function TestimonialCard({ quote, author, title, delay = 0 }) {
  return (
    <motion.div
      className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
    >
      <Quote size={48} className="text-primary mb-4" />
      <p className="text-gray-700 text-lg italic mb-4">"{quote}"</p>
      <div className="font-semibold text-gray-800">{author}</div>
      <div className="text-sm text-gray-500">{title}</div>
    </motion.div>
  );
}

export default TestimonialCard;