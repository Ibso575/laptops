import React from 'react';

const TestimonialSection = () => {
  return (
    <div className="w-full bg-gray-50 py-16 font-sans">
      <div className="max-w-[800px] mx-auto px-4 text-center flex flex-col items-center">
        {/* Quote Icon */}
        <div className="text-gray-300 text-6xl leading-none font-serif mb-6">&quot;</div>
        
        {/* Text */}
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          My first order arrived today in perfect condition. From the time I sent a question about the item to making the purchase, to the shipping and now the delivery, your company, Tecs, has stayed in touch. Such great service. I look forward to shopping on your site in the future and would highly recommend it.
        </p>
        
        {/* Author */}
        <div className="text-sm text-gray-500 font-semibold mb-8">
          - Tama Brown
        </div>
        
        {/* Pagination Dots */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-primary cursor-pointer transition-colors" />
          <div className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-colors" />
          <div className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-colors" />
          <div className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
