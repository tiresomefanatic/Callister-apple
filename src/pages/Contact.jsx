import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-white pt-12">
      <div className="bg-[#F5F5F7] py-20 sm:py-32 text-center">
        <div className="apple-container animate-fade-in">
          <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight text-gray-900 mb-6">Contact.</h1>
          <p className="mt-4 text-xl sm:text-2xl text-gray-500 font-normal">
            We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="apple-container py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24">
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-8 tracking-tight">Get in Touch</h2>
            <div className="space-y-10">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Phone className="h-6 w-6 text-gray-900" strokeWidth={1.5} />
                </div>
                <div className="ml-5">
                  <p className="font-semibold text-gray-900 text-lg">Phone</p>
                  <p className="mt-1 text-gray-500 text-lg">+61 0408 423 066</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Mail className="h-6 w-6 text-gray-900" strokeWidth={1.5} />
                </div>
                <div className="ml-5">
                  <p className="font-semibold text-gray-900 text-lg">Email</p>
                  <p className="mt-1 text-gray-500 text-lg">info@callister.com.au</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <MapPin className="h-6 w-6 text-gray-900" strokeWidth={1.5} />
                </div>
                <div className="ml-5">
                  <p className="font-semibold text-gray-900 text-lg">Location</p>
                  <p className="mt-1 text-gray-500 text-lg">Australia</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-8 tracking-tight">Message</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-apple-blue focus:border-apple-blue sm:text-lg p-3 bg-white"
                    placeholder="Your Name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-apple-blue focus:border-apple-blue sm:text-lg p-3 bg-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <div className="mt-1">
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-apple-blue focus:border-apple-blue sm:text-lg p-3 bg-white"
                    placeholder="+61 ..."
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-apple-blue focus:border-apple-blue sm:text-lg p-3 bg-white resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="btn-apple w-full sm:w-auto text-[17px] px-10 py-3"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;