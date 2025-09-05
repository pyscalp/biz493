import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react';
import TeamMemberCard from '../components/TeamMemberCard';
import { TEAM_MEMBERS } from '../utils/constants';

function About() {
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
          <h1 className="text-5xl font-bold text-gray-800 mb-4">About Website Builder</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering your digital journey with innovative and user-friendly website solutions.
          </p>
        </motion.div>

        {/* Company Story */}
        <section className="bg-white p-8 rounded-lg shadow-lg mb-16">
          <motion.h2
            className="text-3xl font-bold text-gray-800 mb-6 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Our Story
          </motion.h2>
          <motion.p
            className="text-gray-700 leading-relaxed mb-4 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Founded in 20XX, Website Builder was born from a simple idea: to make professional website creation accessible to everyone. We saw the challenges businesses and individuals faced in establishing an online presence – the complexity of coding, the high costs of development, and the time commitment. Our founders envisioned a platform that would remove these barriers, allowing anyone to build a stunning, functional website with ease.
          </motion.p>
          <motion.p
            className="text-gray-700 leading-relaxed text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Since then, we've grown into a passionate team of designers, developers, and support specialists, all dedicated to our mission. We continuously innovate, integrating the latest technologies and design trends to ensure our users always have the best tools at their fingertips. Our journey is defined by the success stories of our clients, and we are proud to be a part of their growth.
          </motion.p>
        </section>

        {/* Mission & Values */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-bold text-gray-800 mb-10 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Our Mission & Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Building size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm">Constantly evolving our platform to offer cutting-edge features.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Heart size={48} className="text-secondary mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Customer Focus</h3>
              <p className="text-gray-600 text-sm">Putting our users first in every decision we make.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Users size={48} className="text-accent mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Simplicity</h3>
              <p className="text-gray-600 text-sm">Making powerful tools easy and intuitive for everyone.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Globe size={48} className="text-primary-dark mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-600 text-sm">Committed to delivering high-quality products and services.</p>
            </motion.div>
          </div>
        </section>

        {/* Our Team */}
        <section>
          <motion.h2
            className="text-3xl font-bold text-gray-800 mb-10 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Meet Our Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamMemberCard
                key={index}
                name={member.name}
                role={member.role}
                description={member.description}
                image={member.image}
                delay={index * 0.2}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;