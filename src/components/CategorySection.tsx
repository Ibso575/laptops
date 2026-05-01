'use client';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import { Product } from '@/types';
import Link from 'next/link';

interface CategorySectionProps {
  title: string;
  tabs: string[];
  bannerImage: string;
  bannerTitle: string;
  products: Product[];
  viewAllLink?: string;
  isLoading?: boolean;
}

const CategorySection: React.FC<CategorySectionProps> = ({ 
  title, 
  tabs, 
  bannerImage, 
  bannerTitle, 
  products,
  viewAllLink = '#',
  isLoading
}) => {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 py-8 font-sans">
      {/* Header and Tabs */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <h2 className="text-xl font-bold text-gray-900 w-[200px]">{title}</h2>
        <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-gray-500">
          {tabs.map((tab, idx) => (
            <button 
              key={idx} 
              className={`hover:text-black transition-colors ${idx === 0 ? 'text-black border-b-2 border-primary pb-1' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-4 h-full">
        {/* Left Banner */}
        <div className="relative w-full lg:w-[230px] flex-shrink-0 min-h-[350px] lg:h-auto overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${bannerImage})` }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="relative z-10 h-full flex flex-col items-center justify-end p-8 text-center text-white pb-12">
            <h3 className="text-2xl font-bold mb-4 tracking-wider">{bannerTitle}</h3>
            <Link href={viewAllLink} className="text-xs font-semibold underline underline-offset-4 hover:text-gray-300">
              See All Products
            </Link>
          </div>
        </div>

        {/* Right Products Grid */}
        <div className="flex-grow grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-0 border-l border-t border-gray-100">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="border-r border-b border-gray-100">
                <ProductSkeleton />
              </div>
            ))
          ) : (
            products.slice(0, 5).map((product, idx) => (
              <div key={product.id} className="border-r border-b border-gray-100">
                <ProductCard product={product} viewType="grid" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
