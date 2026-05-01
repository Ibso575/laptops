'use client';

import React, { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onWishlistClick?: (productId: number) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onWishlistClick }) => {
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  return (
    <div className="flex-grow font-sans flex flex-col">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 border border-gray-200 p-2 text-sm text-gray-500">
        <div>
          Items 1-{products.length} of {products.length}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span>Sort By:</span>
            <select className="border border-gray-300 p-1 font-semibold focus:outline-none focus:border-primary">
              <option>Position</option>
              <option>Price</option>
              <option>Name</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span>Show:</span>
            <select className="border border-gray-300 p-1 font-semibold focus:outline-none focus:border-primary bg-gray-50">
              <option>35 per page</option>
              <option>15 per page</option>
            </select>
          </div>
          <div className="flex items-center gap-2 ml-2">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-1 transition-colors cursor-pointer ${viewType === 'grid' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-1 transition-colors cursor-pointer ${viewType === 'list' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filters tags (mockup) */}
      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex items-center gap-1 border border-gray-300 text-xs px-3 py-1 font-semibold">
          CUSTOM PCS (24)
          <button className="text-red-500 hover:text-red-700 ml-1">×</button>
        </div>
        <div className="flex items-center gap-1 border border-gray-300 text-xs px-3 py-1 font-semibold">
          HP/COMPAQ PCS (24)
          <button className="text-red-500 hover:text-red-700 ml-1">×</button>
        </div>
        <button className="text-xs text-primary font-semibold hover:underline">
          Clear All
        </button>
      </div>

      {/* Grid */}
      <div className={
        viewType === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
          : 'flex flex-col gap-4'
      }>
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            viewType={viewType} 
            onWishlistClick={onWishlistClick}
          />
        ))}
      </div>

      {/* Pagination */}
      {products.length > 0 && (
        <div className="flex justify-center items-center mt-12 gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
            &lt;
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
            2
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 bg-gray-100 text-black font-bold">
            3
          </button>
          <span className="text-gray-400 px-1">...</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
            15
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
            &gt;
          </button>
        </div>
      )}

      {/* Description text */}
      <div className="mt-16 text-sm text-gray-500 leading-relaxed border border-gray-100 p-6 bg-gray-50 text-center">
        <p className="mb-4">
          MSI has unveiled the Prestige Series line of business-class and gaming notebooks. Tuned for color accuracy, the Prestige Series also leverages True Color Technology, which allows users to adjust the display profile to best fit their computing needs.
        </p>
        <p className="mb-4">
          There are six different screen profiles, which are tuned for gaming, reducing eye fatigue, sRGB color accuracy, increasing clarity for words and lines, reducing harmful blue light, and optimizing contrast for watching movies.
        </p>
        <p>
          Given the various display profiles and discrete graphics chip, the Prestige Series notebooks can be used for various design work as well as for office tasks given that the screen can be adjusted for better clarity, color accuracy, or for eye strain reduction. Users working with video or 3D rendering will appreciate the &quot;movie mode&quot; for which contrast is increased.
        </p>
        <button className="mt-4 border border-gray-300 rounded-full px-6 py-1 text-xs font-semibold hover:bg-gray-200 transition-colors cursor-pointer">
          More
        </button>
      </div>

    </div>
  );
};

export default ProductGrid;
