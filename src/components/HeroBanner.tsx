'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroBanner = () => {
  return (
    <div className="w-full bg-black relative max-h-[500px] overflow-hidden">
      {/* We use a placeholder image for the banner. In a real app this would be a specific asset. */}
      {/* For demonstration, using an unsplash gaming banner or similar, or just CSS gradient. */}
      {/* Since we don't have the exact image, I'll create a dark gradient background with text. */}
      
      <div className="absolute inset-0 z-0 bg-black">
        <Image 
          src="https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?q=80&w=2000&auto=format&fit=crop" 
          alt="Pro Gaming Setup" 
          fill
          className="object-cover opacity-60"
          priority
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 py-16 md:py-24 relative z-10 flex flex-col justify-center min-h-[500px]">
        {/* Text and CTA */}
        <div className="flex flex-col text-white max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 uppercase tracking-tighter">
            Next-Gen <span className="text-primary">Performance</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed font-medium">
            Experience the ultimate gaming power with our latest collection of high-end desktops and laptops.
          </p>
          <Link href="/laptops" className="bg-[#0156FF] text-white font-bold px-12 py-4 w-fit hover:bg-blue-700 transition-all transform hover:scale-105 uppercase text-sm rounded-full shadow-lg shadow-blue-500/20">
            Shop the Collection
          </Link>
        </div>
      </div>
      
      {/* Arrows (Decorative) */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md text-white flex items-center justify-center rounded-full cursor-pointer hover:bg-white/20 transition-all z-20">
        &lt;
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md text-white flex items-center justify-center rounded-full cursor-pointer hover:bg-white/20 transition-all z-20">
        &gt;
      </div>
    </div>
  );
};

export default HeroBanner;
