import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const services = [
    { name: 'Management Consulting', path: '/management-consulting' },
    { name: 'Data Analytics and AI', path: '/data-analytics-and-ai' },
    { name: 'Website Development', path: '/website-development' },
    { name: 'Digital Marketing', path: '/digital-marketing' },
    { name: 'Graphic Solutions', path: '/graphic-solutions' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 transition-all duration-300">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-12 text-xs font-normal text-gray-800">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center hover:opacity-70 transition-opacity">
               <span className="font-semibold text-lg tracking-tight">Callister</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-between flex-1 ml-8">
            <Link to="/" className="px-3 hover:text-apple-blue transition-colors text-gray-600">Home</Link>
            <Link to="/about" className="px-3 hover:text-apple-blue transition-colors text-gray-600">About</Link>
            
            <div className="relative group">
              <button 
                className="px-3 hover:text-apple-blue transition-colors text-gray-600 inline-flex items-center cursor-default"
              >
                Services
              </button>
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-0 w-64 rounded-xl shadow-xl bg-white/95 backdrop-blur-xl border border-gray-200/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out p-1 top-full">
                <div className="py-1" role="menu" aria-orientation="vertical">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2 text-[13px] text-gray-700 hover:bg-apple-blue hover:text-white rounded-lg mx-1"
                      role="menuitem"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/contact-us" className="px-3 hover:text-apple-blue transition-colors text-gray-600">Contact</Link>
            
            <div className="flex items-center space-x-4 ml-4">
               <Search className="w-4 h-4 text-gray-500 hover:text-apple-blue cursor-pointer transition-colors" />
               <Link to="/contact-us" className="btn-apple bg-black text-white hover:bg-gray-800 px-3 py-1 rounded-full text-[11px]">Enquire</Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-5 w-5" /> : <Menu className="block h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl absolute top-full left-0 w-full h-screen border-t border-gray-100 animate-fade-in">
          <div className="px-8 pt-8 pb-3 space-y-4">
            <Link 
              to="/" 
              className="block text-xl font-semibold text-gray-800 border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block text-xl font-semibold text-gray-800 border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full text-left flex justify-between items-center text-xl font-semibold text-gray-800 border-b border-gray-100 pb-2"
              >
                Services <ChevronDown className={`h-5 w-5 transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-3 mt-4 mb-4">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block text-base font-medium text-gray-600"
                      onClick={() => setIsOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link 
              to="/contact-us" 
              className="block text-xl font-semibold text-gray-800 border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-8">
              <Link 
                to="/contact-us" 
                className="block w-full text-center bg-apple-blue text-white px-4 py-3 rounded-full font-medium"
                onClick={() => setIsOpen(false)}
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;