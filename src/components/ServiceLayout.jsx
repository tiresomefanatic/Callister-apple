import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ServiceLayout = ({ 
  title, 
  description, 
  heroImage, 
  secondaryImage, 
  features,
  ctaText = "Enquire Now"
}) => {
  return (
    <div className="bg-white pt-12">
      {/* Hero Section */}
      <div className="relative pt-20 pb-20 sm:pb-28 text-center bg-[#F5F5F7] overflow-hidden">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 relative z-10 animate-fade-in">
           <p className="text-orange-600 font-semibold text-xs tracking-wider uppercase mb-3">Service</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-gray-900 mb-6">
            {title}
          </h1>
          <div className="max-w-2xl mx-auto text-xl sm:text-2xl text-gray-500 font-normal leading-relaxed mb-8">
            {description}
          </div>
          <div className="flex justify-center gap-6 items-center">
            <Link
                to="/contact-us"
                className="btn-apple bg-apple-blue text-white rounded-full px-6 py-2 text-[17px] hover:bg-apple-blue-hover transition-all"
              >
                {ctaText}
              </Link>
          </div>
        </div>
        
        {/* Subtle Hero Image Background Blur */}
        <div className="absolute inset-0 z-0 opacity-10 blur-3xl scale-110 pointer-events-none">
           <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-24">
        <div className="apple-container">
          
          {secondaryImage && (
            <div className="mb-32 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <img
                className="rounded-[28px] shadow-lg w-full object-cover h-[400px] md:h-[550px]"
                src={secondaryImage}
                alt="Service illustration"
              />
            </div>
          )}

          {/* Features Grid */}
          {features && features.length > 0 && (
            <div className="mt-16">
               <h3 className="text-4xl font-semibold text-gray-900 mb-16 text-center tracking-tight">Capabilities.</h3>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                 {features.map((feature, index) => (
                   <div key={index} className="flex flex-col items-start group">
                      {feature.icon && (
                        <div className="mb-5 text-gray-900 bg-gray-100 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                          {feature.icon}
                        </div>
                      )}
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-500 leading-relaxed font-normal">{feature.description}</p>
                   </div>
                 ))}
               </div>
            </div>
          )}
          
           <div className="mt-32 text-center bg-[#F5F5F7] rounded-[28px] py-20 px-6">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4 tracking-tight">Ready to start?</h2>
              <p className="text-xl text-gray-500 mb-8 max-w-xl mx-auto">Get in touch to discuss how we can help transform your business.</p>
              <Link
                to="/contact-us"
                className="text-apple-blue hover:underline flex items-center justify-center text-[19px] font-normal"
              >
                Contact our team <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceLayout;