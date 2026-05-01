import React from 'react';

const ZipBanner = () => {
  return (
    <div className="w-full bg-blue-50/50 border-y border-blue-100 py-3 mt-4 mb-12 flex justify-center items-center font-sans">
      <div className="flex items-center gap-2 text-sm text-gray-700">
        <span className="font-bold text-blue-900 italic flex items-center text-lg">
          zip <span className="text-gray-400 font-normal mx-2 text-base">|</span>
        </span>
        <span>own it now, up to 6 months interest free</span>
        <a href="#" className="text-blue-500 hover:underline ml-1">learn more</a>
      </div>
    </div>
  );
};

export default ZipBanner;
