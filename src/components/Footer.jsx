import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#F5F5F7] text-xs text-gray-500 pt-16 pb-10 border-t border-gray-200">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-6 mb-10">
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-gray-900 mb-3 text-[13px]">Callister C&C</h3>
            <p className="leading-relaxed mb-4">
              Holistic Business Consulting to manage your business effectively.
            </p>
             <a 
                href="https://www.linkedin.com/company/69738068/admin/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-2 text-[12px] tracking-wide">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/contact-us" className="hover:underline">Contact</Link></li>
              <li><Link to="/contact-us" className="hover:underline">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-2 text-[12px] tracking-wide">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/management-consulting" className="hover:underline">Management</Link></li>
              <li><Link to="/data-analytics-and-ai" className="hover:underline">Data & AI</Link></li>
              <li><Link to="/website-development" className="hover:underline">Development</Link></li>
              <li><Link to="/digital-marketing" className="hover:underline">Marketing</Link></li>
              <li><Link to="/graphic-solutions" className="hover:underline">Design</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="font-semibold text-gray-900 mb-2 text-[12px] tracking-wide">Contact</h3>
             <ul className="space-y-2">
                <li>Australia</li>
                <li>+61 0408 423 066</li>
                <li><a href="mailto:info@callister.com.au" className="hover:underline hover:text-apple-blue">info@callister.com.au</a></li>
             </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-2 md:mb-0">
             <p>Copyright © {new Date().getFullYear()} Callister Consulting. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="hover:underline border-r border-gray-300 pr-6 last:border-0 last:pr-0">Privacy Policy</a>
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="hover:underline">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;