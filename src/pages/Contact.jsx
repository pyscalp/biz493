import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Thank you for your message! We will get back to you soon.');
    reset();
  };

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
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Get In Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions or ready to start your project? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Your Name"
                name="name"
                register={register}
                errors={errors}
                placeholder="John Doe"
                validationRules={{ required: 'Name is required' }}
              />
              <FormField
                label="Your Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                placeholder="john.doe@example.com"
                validationRules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Invalid email address',
                  },
                }}
              />
              <FormField
                label="Subject"
                name="subject"
                register={register}
                errors={errors}
                placeholder="Website Inquiry"
                validationRules={{ required: 'Subject is required' }}
              />
              <FormField
                label="Your Message"
                name="message"
                isTextArea={true}
                register={register}
                errors={errors}
                placeholder="Tell us about your project or question..."
                validationRules={{ required: 'Message is required', minLength: { value: 10, message: 'Message must be at least 10 characters' } }}
              />
              <Button type="submit" size="lg" variant="primary" className="w-full mt-6">
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            className="flex flex-col space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Contact Information</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-center space-x-4">
                  <Mail size={28} className="text-primary flex-shrink-0" />
                  <span>info@websitebuilder.com</span>
                </li>
                <li className="flex items-center space-x-4">
                  <Phone size={28} className="text-primary flex-shrink-0" />
                  <span>+1 (234) 567-890</span>
                </li>
                <li className="flex items-center space-x-4">
                  <MapPin size={28} className="text-primary flex-shrink-0" />
                  <span>123 Web Street, Digital City, DC 12345</span>
                </li>
              </ul>
            </div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-lg flex-grow"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Find Us on the Map</h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-center">
                {/* Placeholder for a map, e.g., Google Maps iframe */}
                <p>Map Placeholder</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;