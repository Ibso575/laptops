import React from 'react';
import Link from 'next/link';
import { ChevronUp } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-full md:w-[250px] flex-shrink-0 font-sans space-y-6">
      {/* Filters */}
      <div className="bg-gray-50 p-4 border border-gray-200 flex flex-col space-y-4">
        <h3 className="font-bold text-center">Filters</h3>
        <button className="border border-gray-300 rounded-full py-1 text-xs text-gray-500 font-semibold hover:bg-gray-100 transition-colors">
          Clear Filter
        </button>

        {/* Category */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-2 font-semibold text-sm cursor-pointer hover:text-primary">
            <span>Category</span>
            <ChevronUp className="w-4 h-4" />
          </div>
          <ul className="space-y-2 text-xs text-gray-600">
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>CUSTOM PCS</span>
              <span className="text-gray-400">15</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>MSI ALL-IN-ONE PCS</span>
              <span className="text-gray-400">45</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>HP/COMPAQ PCS</span>
              <span className="text-gray-400">1</span>
            </li>
          </ul>
        </div>

        {/* Price */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-2 font-semibold text-sm cursor-pointer hover:text-primary">
            <span>Price</span>
            <ChevronUp className="w-4 h-4" />
          </div>
          <ul className="space-y-2 text-xs text-gray-600">
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$0.00 - $1,000.00</span>
              <span className="text-gray-400">19</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$1,000.00 - $2,000.00</span>
              <span className="text-gray-400">21</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$2,000.00 - $3,000.00</span>
              <span className="text-gray-400">9</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$3,000.00 - $4,000.00</span>
              <span className="text-gray-400">6</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$4,000.00 - $5,000.00</span>
              <span className="text-gray-400">3</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$5,000.00 - $6,000.00</span>
              <span className="text-gray-400">1</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$6,000.00 - $7,000.00</span>
              <span className="text-gray-400">1</span>
            </li>
            <li className="flex justify-between hover:text-primary cursor-pointer">
              <span>$7,000.00 And Above</span>
              <span className="text-gray-400">1</span>
            </li>
          </ul>
        </div>

        {/* Color */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-2 font-semibold text-sm cursor-pointer hover:text-primary">
            <span>Color</span>
            <ChevronUp className="w-4 h-4" />
          </div>
          <div className="flex gap-2">
            <button className="w-6 h-6 rounded-full bg-black border border-gray-300 hover:ring-2 ring-primary transition-all"></button>
            <button className="w-6 h-6 rounded-full bg-red-600 border border-gray-300 ring-2 ring-primary transition-all"></button>
          </div>
        </div>

        {/* Filter Name */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-4 font-semibold text-sm cursor-pointer hover:text-primary">
            <span>Filter Name</span>
            <ChevronUp className="w-4 h-4" />
          </div>
          <button className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2 rounded-full transition-colors">
            Apply Filters (2)
          </button>
        </div>
      </div>

      {/* Brands */}
      <div className="bg-gray-50 p-4 border border-gray-200 flex flex-col space-y-4">
        <h3 className="font-bold text-center">Brands</h3>
        <button className="border border-gray-300 rounded-full py-1 text-xs text-gray-500 font-semibold hover:bg-gray-100 transition-colors">
          All Brands
        </button>
        <div className="grid grid-cols-2 gap-4 mt-2">
          {/* Brand Placeholders */}
          {['ROCCAT', 'MSI', 'Thermaltake', 'ADATA', 'HP', 'GIGABYTE'].map(brand => (
            <div key={brand} className="text-xs font-bold text-gray-400 flex items-center justify-center border border-gray-200 h-12 bg-white cursor-pointer hover:border-primary hover:text-primary transition-colors">
              {brand}
            </div>
          ))}
        </div>
      </div>

      {/* Compare Products */}
      <div className="bg-gray-50 p-4 border border-gray-200 flex flex-col items-center">
        <h3 className="font-bold mb-2">Compare Products</h3>
        <p className="text-xs text-gray-500">You have no items to compare.</p>
      </div>

      {/* My Wish List */}
      <div className="bg-gray-50 p-4 border border-gray-200 flex flex-col items-center">
        <h3 className="font-bold mb-2">My Wish List</h3>
        <p className="text-xs text-gray-500 text-center">You have no items in your wish list.</p>
      </div>

      {/* Promo Image Placeholder */}
      <div className="w-full h-[350px] bg-black text-white flex flex-col items-center justify-end p-4 text-center">
        <div className="font-bold text-lg">noblechairs</div>
        <div className="text-xl font-extrabold mb-1">THE ICON SERIES</div>
        <p className="text-xs text-gray-400 mb-4">Become an icon</p>
      </div>

    </aside>
  );
};

export default Sidebar;
