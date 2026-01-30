import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Rocket, RefreshCw, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white pt-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-16 sm:pb-24 lg:pb-32 text-center bg-[#F5F5F7]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-2">
            Callister Consulting.
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6">
            Holistic Business.
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-gray-500 max-w-2xl mx-auto font-normal leading-relaxed">
            Increase your awareness of the complex ecosystem within your organisation.
          </p>
          <div className="mt-8 flex justify-center gap-6 items-center">
            <Link
              to="/contact-us"
              className="btn-apple bg-apple-blue text-white rounded-full px-6 py-2 text-[17px] hover:bg-apple-blue-hover transition-all"
            >
              Enquire now
            </Link>
            <Link
              to="/about"
              className="text-apple-blue hover:underline flex items-center text-[17px] font-normal"
            >
              Learn more <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
        
        {/* Hero Image / Graphic Placeholder */}
        <div className="mt-12 sm:mt-16 mx-auto max-w-5xl px-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
           <img 
             src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
             alt="Modern Office" 
             className="rounded-[24px] shadow-2xl w-full object-cover h-[400px] sm:h-[600px]"
           />
        </div>
      </div>

      {/* Why Choose Section - Grid Layout */}
      <div className="py-24 bg-white">
        <div className="apple-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4 tracking-tight">
              Why Callister?
            </h2>
            <p className="text-xl text-gray-500">Expertise that scales with your ambition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-[#F5F5F7] p-8 sm:p-12 rounded-[28px] hover:scale-[1.01] transition-transform duration-300">
              <div className="mb-6 text-gray-900">
                <Briefcase className="h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Your Virtual COO.</h3>
              <p className="text-gray-500 font-medium text-lg mb-4">Focus on your vision.</p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Founders succeed because of their vision. As a business grows, time is diverted to administration. Engage a virtual COO to stay focused on growth.
              </p>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-900 cursor-pointer hover:bg-gray-50">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#F5F5F7] p-8 sm:p-12 rounded-[28px] hover:scale-[1.01] transition-transform duration-300">
              <div className="mb-6 text-gray-900">
                <Users className="h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Strengthen Your Board.</h3>
              <p className="text-gray-500 font-medium text-lg mb-4">Holistic expertise.</p>
              <p className="text-gray-500 leading-relaxed mb-6">
                A healthy board needs specialists. Having a holistic director ensures issues are addressed in their entirety, not just based on their origin.
              </p>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-900 cursor-pointer hover:bg-gray-50">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#F5F5F7] p-8 sm:p-12 rounded-[28px] hover:scale-[1.01] transition-transform duration-300">
              <div className="mb-6 text-gray-900">
                <Rocket className="h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Business Growth Pilot.</h3>
              <p className="text-gray-500 font-medium text-lg mb-4">Next level transition.</p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Transitioning to the next phase is metamorphic. Engaging a holistic consultant provides an understanding of the what, where, how, and why.
              </p>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-900 cursor-pointer hover:bg-gray-50">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#F5F5F7] p-8 sm:p-12 rounded-[28px] hover:scale-[1.01] transition-transform duration-300">
              <div className="mb-6 text-gray-900">
                <RefreshCw className="h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Transformation Pilot.</h3>
              <p className="text-gray-500 font-medium text-lg mb-4">Major overhaul.</p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Structural change is risky. Most projects fail because they focus on the target change rather than seeing it holistically.
              </p>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-900 cursor-pointer hover:bg-gray-50">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;