import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.name - Name of the service.
 * @param {string} props.description - Description of the service.
 * @param {string} props.icon - Lucide icon name (e.g., 'Monitor').
 * @param {number} [props.delay=0] - Animation delay.
 */
function ServiceCard({ name, description, icon, delay = 0 }) {
  const IconComponent = LucideIcons[icon];

  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-lg text-center h-full flex flex-col items-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
    >
      {IconComponent && <IconComponent size={48} className="text-primary mb-4" />}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;