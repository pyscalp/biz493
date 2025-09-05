import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from './LazyImage';

/**
 * @param {object} props
 * @param {string} props.name - Member's name.
 * @param {string} props.role - Member's role.
 * @param {string} props.description - Member's short description.
 * @param {string} props.image - Image URL of the member.
 * @param {number} [props.delay=0] - Animation delay.
 */
function TeamMemberCard({ name, role, description, image, delay = 0 }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-lg text-center h-full flex flex-col items-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
    >
      <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-primary-light">
        <LazyImage src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-1">{name}</h3>
      <p className="text-primary text-md font-medium mb-3">{role}</p>
      <p className="text-gray-600 text-sm flex-grow">{description}</p>
    </motion.div>
  );
}

export default TeamMemberCard;