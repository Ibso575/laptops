'use client';
import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg animate-pulse flex flex-col h-full">
      <div className="w-full aspect-square bg-gray-200 rounded-md mb-4" style={{ animationDuration: '0.5s' }}></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" style={{ animationDuration: '0.5s' }}></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" style={{ animationDuration: '0.5s' }}></div>
      <div className="mt-auto">
        <div className="h-3 bg-gray-100 rounded w-1/4 mb-2" style={{ animationDuration: '0.5s' }}></div>
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" style={{ animationDuration: '0.5s' }}></div>
        <div className="h-10 bg-gray-200 rounded-full w-full" style={{ animationDuration: '0.5s' }}></div>
      </div>
      
      <style jsx>{`
        .animate-pulse {
          animation: pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: .5;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductSkeleton;
