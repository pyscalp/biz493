import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import PricingCard from '../components/PricingCard';
import Button from '../components/Button';
import { SERVICES_DATA, PRICING_PLANS } from '../utils/constants';
import { Lightbulb, Zap } from 'lucide-react';

function Services() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Our Services & Solutions</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From stunning designs to powerful e-commerce, we offer a comprehensive suite of services to bring your vision to life.
          </p>
        </motion.div>

        {/* Service Cards Section */}
        <section className="mb-16">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-800 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            What We Offer
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard
                key={service.name}
                name={service.name}
                description={service.description}
                icon={service.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-800 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Simple & Transparent Pricing
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
            {PRICING_PLANS.map((plan, index) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                period={plan.period}
                features={plan.features}
                isPopular={plan.isPopular}
                delay={index * 0.2}
              />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white p-8 rounded-lg shadow-lg">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-800 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="flex items-start p-4 rounded-lg bg-gray-50"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Lightbulb size={48} className="text-primary mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovative Platform</h3>
                <p className="text-gray-600">
                  Our cutting-edge platform is constantly updated with the latest features and technologies, ensuring your website is always ahead of the curve.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-4 rounded-lg bg-gray-50"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Zap size={48} className="text-secondary mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Blazing Fast Performance</h3>
                <p className="text-gray-600">
                  We optimize every aspect of your site for speed, providing an exceptional user experience and better search engine rankings.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-4 rounded-lg bg-gray-50"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Users size={48} className="text-accent mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Dedicated Support</h3>
                <p className="text-gray-600">
                  Our friendly and knowledgeable support team is always ready to assist you, ensuring a smooth and hassle-free experience.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-4 rounded-lg bg-gray-50"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Building size={48} className="text-primary-dark mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Scalable Solutions</h3>
                <p className="text-gray-600">
                  Whether you're a startup or a large enterprise, our solutions are designed to grow with your business needs.
                </p>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button size="lg" variant="primary">
              <Link to="/contact">Get a Custom Quote</Link>
            </Button>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

export default Services;