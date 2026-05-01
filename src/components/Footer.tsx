import React from 'react';
import Link from 'next/link';
import { Headphones, User, Tag } from 'lucide-react';
import Image from 'next/image';

// Custom Social Icons since they might be missing in this lucide version
const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="w-full font-sans mt-16">
      {/* Features Section */}
      <div className="bg-[#F5F7FF] py-12 border-t border-gray-border">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#0156FF] flex items-center justify-center text-white mb-4">
              <Headphones className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Product Support</h3>
            <p className="text-gray-dark text-sm max-w-[250px]">
              Up to 3 years on-site warranty available for your peace of mind.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#0156FF] flex items-center justify-center text-white mb-4">
              <User className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Personal Account</h3>
            <p className="text-gray-dark text-sm max-w-[250px]">
              With big discounts, free delivery and a dedicated support specialist.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#0156FF] flex items-center justify-center text-white mb-4">
              <Tag className="w-8 h-8 transform -rotate-90" />
            </div>
            <h3 className="font-bold text-lg mb-2">Amazing Savings</h3>
            <p className="text-gray-dark text-sm max-w-[250px]">
              Up to 70% off new Products, you can be sure of the best price.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer (Black) */}
      <div className="bg-black text-white py-12">
        <div className="max-w-[1400px] mx-auto px-4">

          {/* Newsletter */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Sign Up To Our Newsletter.</h2>
              <p className="text-gray-400 text-sm">Be the first to hear about the latest offers.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-transparent border border-gray-600 text-white px-4 py-2 w-full md:w-[300px] focus:outline-none focus:border-primary transition-colors rounded-l-md"
              />
              <button className="bg-[#0156FF] hover:bg-blue-700 text-white px-8 py-2 font-semibold transition-colors cursor-pointer rounded-r-md">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm text-gray-400 mb-12">
            <div>
              <h4 className="text-white font-bold mb-4">Information</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">About Zip</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Search</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Orders and Returns</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Advanced Search</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Newsletter Subscription</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">PC Parts</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">CPUs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Add On Cards</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Hard Drives (Internal)</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Graphic Cards</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Keyboards / Mice</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Cases / Power Supplies / Cooling</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">RAM (Memory)</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Software</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Speakers / Headsets</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Motherboards</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Desktop PCs</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">Custom PCs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Servers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">MSI All-In-One PCs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">HP/Compaq PCs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">ASUS PCs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Tecs PCs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Laptops</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">Everyday Use Notebooks</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">MSI Workstation Series</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">MSI Prestige Series</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Tablets and Pads</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Netbooks</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Infinity Gaming Notebooks</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Address</h4>
              <ul className="space-y-2">
                <li>Address: 1234 Street Adress City Address, 1234</li>
                <li>Phones: <span className="text-[#0156FF]">(00) 1234 5678</span></li>
                <li>We are open: Monday-Thursday: 9:00 AM - 5:30 PM</li>
                <li>Friday: 9:00 AM - 6:00 PM</li>
                <li>Saturday: 11:00 AM - 5:00 PM</li>
                <li>E-mail: <Link href="mailto:shop@email.com" className="text-[#0156FF] hover:underline">shop@email.com</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            </div>
            <div className="flex gap-2 items-center">
              {/* Payment icons placeholder */}
              <div className="flex items-center gap-1">
                <div className="bg-white/10 px-2 py-1 rounded text-[8px] border border-white/20">PAYPAL</div>
                <div className="bg-white/10 px-2 py-1 rounded text-[8px] border border-white/20">VISA</div>
                <div className="bg-white/10 px-2 py-1 rounded text-[8px] border border-white/20">MASTERCARD</div>
                <div className="bg-white/10 px-2 py-1 rounded text-[8px] border border-white/20">MAESTRO</div>
                <div className="bg-white/10 px-2 py-1 rounded text-[8px] border border-white/20">DISCOVER</div>
              </div>
            </div>
            <div>
              Copyright © 2026 Shop Pty. Ltd.
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;


