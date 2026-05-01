'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface FilterState {
  category: string[];
  price: string[];
  brands: string[];
  color: string[];
}

const ExpandIcon = ({ expanded }: { expanded: boolean }) => 
  expanded ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />;

const FilterSidebar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get('category')?.split(',') || [],
    price: searchParams.get('price')?.split(',') || [],
    brands: searchParams.get('brands')?.split(',') || [],
    color: searchParams.get('color')?.split(',') || []
  });

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    color: true,
    brands: true,
    filterName: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckboxChange = (section: keyof FilterState, value: string) => {
    setFilters(prev => {
      const currentList = prev[section];
      const newList = currentList.includes(value)
        ? currentList.filter(item => item !== value)
        : [...currentList, value];
      return { ...prev, [section]: newList };
    });
  };

  const createQueryString = (newFilters: FilterState) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value.length > 0) {
        params.set(key, value.join(','));
      } else {
        params.delete(key);
      }
    });
    return params.toString();
  };

  const clearFilters = () => {
    setFilters({ category: [], price: [], brands: [], color: [] });
    router.push(pathname);
  };

  const applyFilters = () => {
    router.push(`${pathname}?${createQueryString(filters)}`);
  };

  return (
    <div className="w-full lg:w-[240px] flex-shrink-0 font-sans">
      <div className="bg-gray-50/50 p-4 border border-gray-100">
        <h3 className="text-center font-bold text-sm mb-4">Filters</h3>
        <button 
          onClick={clearFilters}
          className="w-full py-2 border border-gray-300 text-xs font-semibold rounded-sm hover:bg-gray-100 transition-colors mb-6 cursor-pointer"
        >
          Clear Filter
        </button>

        {/* Category */}
        <div className="mb-4">
          <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('category')}>
            <span className="text-sm font-semibold">Category</span>
            <ExpandIcon expanded={expandedSections.category} />
          </div>
          {expandedSections.category && (
            <div className="space-y-2 text-xs text-gray-600 pl-1">
              {['CUSTOM PCS', 'MSI ALL-IN-ONE PCS', 'HP/COMPAQ PCS'].map(cat => (
                <div key={cat} className="flex justify-between cursor-pointer hover:text-black">
                  <span className={filters.category.includes(cat) ? 'font-bold text-black' : ''} onClick={() => handleCheckboxChange('category', cat)}>{cat}</span>
                  <span className="text-gray-400">({(cat.length * 3) % 25 + 1})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('price')}>
            <span className="text-sm font-semibold">Price</span>
            <ExpandIcon expanded={expandedSections.price} />
          </div>
          {expandedSections.price && (
            <div className="space-y-2 text-xs text-gray-600 pl-1">
              {['$0.00 - $1,000.00', '$1,000.00 - $2,000.00', '$2,000.00 - $3,000.00', '$3,000.00 - $4,000.00', '$4,000.00 - $5,000.00', '$5,000.00 - $6,000.00', '$6,000.00 - $7,000.00', '$7,000.00 And Above'].map(p => (
                <div key={p} className="flex justify-between cursor-pointer hover:text-black">
                  <span className={filters.price.includes(p) ? 'font-bold text-black' : ''} onClick={() => handleCheckboxChange('price', p)}>{p}</span>
                  <span className="text-gray-400">({(p.length * 2) % 30 + 1})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Color */}
        <div className="mb-4">
          <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('color')}>
            <span className="text-sm font-semibold">Color</span>
            <ExpandIcon expanded={expandedSections.color} />
          </div>
          {expandedSections.color && (
            <div className="flex gap-2 pl-1">
              <button 
                onClick={() => handleCheckboxChange('color', 'black')}
                className={`w-5 h-5 rounded-full bg-black cursor-pointer ${filters.color.includes('black') ? 'ring-2 ring-offset-2 ring-primary' : 'border border-gray-300'}`} 
              />
              <button 
                onClick={() => handleCheckboxChange('color', 'red')}
                className={`w-5 h-5 rounded-full bg-red-600 cursor-pointer ${filters.color.includes('red') ? 'ring-2 ring-offset-2 ring-primary' : 'border border-gray-300'}`} 
              />
            </div>
          )}
        </div>

        {/* Filter Name */}
        <div className="mb-6">
          <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('filterName')}>
            <span className="text-sm font-semibold">Filter Name</span>
            <ExpandIcon expanded={expandedSections.filterName} />
          </div>
          <button 
            onClick={applyFilters}
            className="w-full bg-primary text-white text-xs font-semibold py-2 rounded-full hover:bg-primary-hover transition-colors mt-2 cursor-pointer"
          >
            Apply Filters (3)
          </button>
        </div>
      </div>

      {/* Brands */}
      <div className="bg-gray-50/50 p-4 border border-gray-100 mt-4 text-center">
        <h3 className="font-bold text-sm mb-4">Brands</h3>
        <button className="w-full py-2 border border-gray-300 text-xs font-semibold rounded-sm hover:bg-gray-100 transition-colors mb-4 cursor-pointer">
          All Brands
        </button>
        <div className="grid grid-cols-2 gap-4 items-center opacity-70">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Roccat_logo.svg/2560px-Roccat_logo.svg.png" alt="ROCCAT" className="w-full h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Msi_logo.svg/1024px-Msi_logo.svg.png" alt="MSI" className="w-full h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Thermaltake_logo.svg/1200px-Thermaltake_logo.svg.png" alt="Thermaltake" className="w-full h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/ADATA_Logo.svg/1200px-ADATA_Logo.svg.png" alt="ADATA" className="w-full h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/100px-HP_logo_2012.svg.png" alt="HP" className="w-full h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Gigabyte_Technology_logo.svg/2560px-Gigabyte_Technology_logo.svg.png" alt="GIGABYTE" className="w-full h-8 object-contain" />
        </div>
      </div>

      <style jsx global>{`
        /* Attempt to hide dev-only floating indicators like Turbopack/Najot Talim logo if they are injected */
        [id*="nextjs-portal"], 
        [class*="nextjs-portal"],
        div[style*="z-index: 2147483647"],
        div[style*="z-index: 9999"] {
          display: none !important;
          visibility: hidden !important;
          pointer-events: none !important;
          opacity: 0 !important;
        }
      `}</style>

      {/* Compare Products */}
      <div className="bg-gray-50/50 p-4 border border-gray-100 mt-4 text-center">
        <h3 className="font-bold text-sm mb-2">Compare Products</h3>
        <p className="text-xs text-gray-500">You have no items to compare.</p>
      </div>

      {/* My Wish List */}
      <div className="bg-gray-50/50 p-4 border border-gray-100 mt-4 text-center">
        <h3 className="font-bold text-sm mb-2">My Wish List</h3>
        <p className="text-xs text-gray-500">You have no items in your wish list.</p>
      </div>

      {/* Promotional Banner */}
      <div className="mt-4 relative w-full h-[400px]">
        <Image 
          src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=600&auto=format&fit=crop" 
          alt="Noblechairs"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-end p-4 text-center pb-8">
          <span className="text-white text-xl font-bold tracking-widest">noblechairs</span>
          <span className="text-white text-sm">THE ICON SERIES</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
