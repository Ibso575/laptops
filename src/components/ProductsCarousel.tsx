'use client';
import React, { useRef } from 'react';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import { Product } from '@/types';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductsCarouselProps {
  products: Product[];
  title: string;
  isLoading?: boolean;
}

const ProductsCarousel: React.FC<ProductsCarouselProps> = ({ products, title, isLoading }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.clientWidth * 0.8;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 py-12 font-sans relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
        <Link href="/products" className="text-sm text-blue-500 hover:underline">
          See All New Products
        </Link>
      </div>
      
      <div className="relative group">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 w-10 h-10 bg-gray-200/80 hover:bg-gray-300 flex items-center justify-center rounded-full z-10 shadow-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        <div 
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="min-w-[240px] md:min-w-[280px] w-[280px] flex-shrink-0 snap-start">
                <ProductSkeleton />
              </div>
            ))
          ) : (
            products.map((product) => (
              <div key={product.id} className="min-w-[240px] md:min-w-[280px] w-[280px] flex-shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 w-10 h-10 bg-gray-200/80 hover:bg-gray-300 flex items-center justify-center rounded-full z-10 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>
      
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ProductsCarousel;
