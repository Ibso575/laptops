import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export const metadata = {
  title: 'Contact Us - MSI E-commerce',
  description: 'Get in touch with us.',
};

export default function ContactPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Contact Us' }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 py-8">
        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Contact Form */}
          <div className="flex-grow max-w-3xl">
            <p className="text-sm text-gray-800 mb-2">We love hearing from you, our Shop customers.</p>
            <p className="text-sm text-gray-800 mb-8">Please contact us and we will make sure to get back to you as soon as we possibly can.</p>

            <form className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label className="block text-sm font-bold mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold mb-2">
                    Your Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Your Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Your Phone Number"
                  className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  What&apos;s on your mind? <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Jot us a note and we'll get back to you as quickly as possible"
                  rows={6}
                  className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors resize-none text-sm"
                  required
                ></textarea>
              </div>

              <div className="mt-2">
                <button
                  type="submit"
                  className="bg-[#0156FF] hover:bg-blue-700 text-white font-bold py-3 px-12 rounded-full transition-colors cursor-pointer text-sm"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* Contact Information Sidebar */}
          <div className="bg-[#F5F7FF] p-10 lg:w-[400px] h-fit flex flex-col gap-8">
            
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-sm mb-1">Address:</h3>
                <p className="text-xs text-gray-700">1234 Street Adress City Address, 1234</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-sm mb-1">Phone:</h3>
                <p className="text-xs text-gray-700">(00)1234 5678</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-sm mb-1">We are open:</h3>
                <p className="text-xs text-gray-700 mb-1">Monday - Thursday: 9:00 AM - 5:30 PM</p>
                <p className="text-xs text-gray-700 mb-1">Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-xs text-gray-700">Saturday: 11:00 AM - 5:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-sm mb-1">E-mail:</h3>
                <a href="mailto:shop@email.com" className="text-[#0156FF] hover:underline text-xs">
                  shop@email.com
                </a>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

