import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';

/**
 * @param {object} props
 * @param {string} props.name - Name of the pricing plan.
 * @param {string} props.price - Price of the plan.
 * @param {string} props.period - Billing period (e.g., 'month').
 * @param {string[]} props.features - Array of features included.
 * @param {boolean} [props.isPopular=false] - Whether this plan is marked as popular.
 * @param {number} [props.delay=0] - Animation delay.
 */
function PricingCard({ name, price, period, features, isPopular = false, delay = 0 }) {
  return (
    <motion.div
      className={`bg-white p-8 rounded-lg shadow-xl text-center flex flex-col h-full ${isPopular ? 'border-2 border-primary scale-105' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ scale: isPopular ? 1.06 : 1.03, transition: { duration: 0.2 } }}
    >
      {isPopular && (
        <div className="absolute -top-3 right-0 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
          Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
      <div className="text-5xl font-extrabold text-primary mb-4">
        {price}<span className="text-xl text-gray-500">/{period}</span>
      </div>
      <ul className="text-gray-600 mb-8 flex-grow space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center justify-center text-left">
            <Check size={20} className="text-accent mr-2 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button variant={isPopular ? 'secondary' : 'primary'} size="lg" className="w-full mt-auto">
        Choose Plan
      </Button>
    </motion.div>
  );
}

export default PricingCard;