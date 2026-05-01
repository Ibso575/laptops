import React from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="w-full flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-2 px-4 flex justify-between items-center flex-wrap gap-2">
        <div className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          <span className="font-semibold text-gray-400">Mon-Thu:</span>
          <span className="font-bold">9:00 AM - 5:30 PM</span>
          <ChevronDown className="w-4 h-4 ml-1" />
        </div>
        <div className="text-gray-400 hidden md:block">
          Visit our showroom in 1234 Street Adress City Address, 1234{' '}
          <Link href="/contact" className="text-white font-semibold underline hover:text-gray-200">
            Contact Us
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-semibold">Call Us: (00) 1234 5678</span>

        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full border-b border-gray-border bg-white sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center justify-center bg-primary text-white w-10 h-10 rounded-full hover:bg-primary-hover transition-colors">
            {/* Simple logo representation */}
            <div className="w-4 h-4 bg-white transform rotate-45"></div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold">
            <Link href="/laptops" className="hover:text-primary transition-colors cursor-pointer">Laptops</Link>
            <Link href="/desktops" className="hover:text-primary transition-colors cursor-pointer">Desktop PCs</Link>
            <Link href="/networking" className="hover:text-primary transition-colors cursor-pointer">Networking Devices</Link>
            <Link href="/printers" className="hover:text-primary transition-colors cursor-pointer">Printers & Scanners</Link>
            <Link href="/parts" className="hover:text-primary transition-colors cursor-pointer">PC Parts</Link>
            <Link href="/other" className="hover:text-primary transition-colors cursor-pointer">All Other Products</Link>
            <Link href="/repairs" className="hover:text-primary transition-colors cursor-pointer">Repairs</Link>
            <Link href="/deals" className="border-2 border-primary text-primary px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors cursor-pointer">
              Our Deals
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button className="hover:text-primary transition-colors cursor-pointer">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/cart" className="relative hover:text-primary transition-colors cursor-pointer">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                1
              </span>
            </Link>
            <button className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 cursor-pointer hover:border-primary transition-colors">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <User className="w-5 h-5 text-gray-500" />
              </div>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
