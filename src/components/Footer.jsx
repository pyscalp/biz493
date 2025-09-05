import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-darkbg text-darktext py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center space-x-2 mb-4">
            <img src="/images/logo.svg" alt="Website Builder Logo" className="h-8 w-8 filter invert" />
            <span className="text-2xl font-bold text-white">Website Builder</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering businesses and individuals to create stunning, high-performing websites with ease. Your online success starts here.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center space-x-2">
              <MapPin size={18} className="text-primary" />
              <span className="text-gray-400">123 Web Street, Digital City, DC 12345</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={18} className="text-primary" />
              <a href="tel:+1234567890" className="text-gray-400 hover:text-primary transition-colors duration-200">+1 (234) 567-890</a>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={18} className="text-primary" />
              <a href="mailto:info@websitebuilder.com" className="text-gray-400 hover:text-primary transition-colors duration-200">info@websitebuilder.com</a>
            </li>
            <li className="flex items-center space-x-2">
              <Globe size={18} className="text-primary" />
              <a href="https://www.websitebuilder.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors duration-200">www.websitebuilder.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Website Builder. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;