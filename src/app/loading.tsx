'use client';
import React from 'react';
import ProductSkeleton from '@/components/ProductSkeleton';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      {/* Header Skeleton Placeholder */}
      <div className="h-[92px] w-full bg-gray-50 border-b border-gray-100"></div>

      {/* Hero Skeleton Placeholder */}
      <div className="w-full h-[500px] bg-gray-100 animate-pulse"></div>

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 py-12">
        {/* Title Skeleton */}
        <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>

        {/* Product Grid Skeleton */}
        <div className="flex gap-4 overflow-hidden mb-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="min-w-[280px] w-[280px] flex-shrink-0">
              <ProductSkeleton />
            </div>
          ))}
        </div>

        {/* Banner Skeleton */}
        <div className="h-40 bg-gray-100 rounded-lg w-full mb-12"></div>

        {/* Category Section Skeleton */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="h-8 bg-gray-200 rounded w-48"></div>
          <div className="flex gap-4 h-[400px]">
             <div className="w-[230px] bg-gray-100 rounded"></div>
             <div className="flex-grow grid grid-cols-4 gap-4">
               {Array.from({ length: 4 }).map((_, i) => (
                 <ProductSkeleton key={i} />
               ))}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
