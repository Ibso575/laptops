'use client';
import React from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';
import { Grid, List, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProductListProps {
  initialProducts: Product[];
  total: number;
  currentPage: number;
  initialView: 'list' | 'grid';
  initialSort: string;
}

export default function ProductList({ initialProducts, total, currentPage, initialView, initialSort }: ProductListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = React.useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const setView = (v: 'list' | 'grid') => {
    router.push(`${pathname}?${createQueryString('view', v)}`);
  };

  const setPage = (p: number) => {
    router.push(`${pathname}?${createQueryString('page', p.toString())}`);
  };

  const totalPages = Math.ceil(total / 5);

  return (
    <div className="w-full flex flex-col font-sans">
      {/* Top Bar Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b border-gray-100 pb-4">
        <div className="text-sm text-gray-500">
          Items {((currentPage - 1) * 5) + 1}-{Math.min(currentPage * 5, total)} of {total}
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          {/* Active Filters tags (Mocked to match image) */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="border border-gray-300 px-3 py-1 flex items-center gap-2 rounded-sm cursor-pointer hover:bg-gray-50">
              CUSTOM PCS (24) <X className="w-3 h-3 text-red-500" />
            </span>
            <span className="border border-gray-300 px-3 py-1 flex items-center gap-2 rounded-sm cursor-pointer hover:bg-gray-50">
              HP/COMPAQ PCS (24) <X className="w-3 h-3 text-red-500" />
            </span>
            <span className="cursor-pointer hover:underline text-gray-700">Clear All</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
             <span className="text-gray-500">Sort By:</span>
             <select 
                className="border border-gray-300 rounded-sm px-2 py-1 bg-white focus:outline-none font-bold cursor-pointer"
                value={initialSort}
                onChange={(e) => router.push(`${pathname}?${createQueryString('sort', e.target.value)}`)}
             >
               <option value="Position">Position</option>
               <option value="Price">Price</option>
               <option value="Name">Name</option>
             </select>
          </div>

          <div className="flex items-center gap-2">
             <span className="text-gray-500">Show:</span>
             <select className="border border-gray-300 rounded-sm px-2 py-1 bg-white focus:outline-none font-bold cursor-pointer">
               <option value="5">5 per page</option>
               <option value="15">15 per page</option>
               <option value="35">35 per page</option>
             </select>
          </div>

          {/* View Toggles */}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setView('grid')} 
              className={`p-1.5 cursor-pointer ${initialView === 'grid' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('list')} 
              className={`p-1.5 cursor-pointer ${initialView === 'list' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Product List/Grid */}
      <div className={initialView === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border-t border-l border-gray-200" : "flex flex-col w-full"}>
        {initialProducts.map(product => (
          <div key={product.id} className={initialView === 'grid' ? "border-b border-r border-gray-200" : ""}>
            <ProductCard product={product} viewType={initialView} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 mb-8 gap-2 font-sans text-sm">
          <button 
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
            className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-gray-500" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => {
             // Simple pagination logic: show 1, 2, 3, ..., last
             if (p === 1 || p === 2 || p === 3 || p === totalPages) {
               return (
                 <button 
                   key={p}
                   onClick={() => setPage(p)}
                   className={`w-10 h-10 flex items-center justify-center rounded-full font-bold transition-colors cursor-pointer ${currentPage === p ? 'bg-black text-white' : 'border border-gray-300 hover:bg-gray-100 text-gray-700'}`}
                 >
                   {p}
                 </button>
               )
             }
             if (p === 4) {
               return <span key="ellipsis" className="w-10 h-10 flex items-center justify-center text-gray-500">...</span>
             }
             return null;
          })}

          <button 
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
            className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      )}

      {/* SEO Text Block */}
      <div className="mt-8 text-xs text-gray-400 leading-loose max-w-[1200px] text-center mx-auto mb-16">
        MSI has unveiled the Prestige Series line of business-class and gaming notebooks. Tuned for color accuracy, the Prestige Series also leverages True Color Technology, which allows users to adjust the display profile to best fit their computing needs.
        <br/><br/>
        There are six different screen profiles, which are tuned for gaming, reducing eye fatigue, sRGB color accuracy, increasing clarity for words and lines, reducing harmful blue light, and optimizing contrast for watching movies. 
        Given the various display profiles and discrete graphics chip, the Prestige Series notebooks can be used for various design work as well as for office tasks given that the screen can be adjusted for better clarity, color accuracy, or for eye strain reduction. Users working with video or 3D rendering will appreciate the &quot;movie mode&quot; for which contrast is increased.
        <br/><br/>
        <button className="border border-gray-300 px-6 py-2 rounded-full font-bold text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer mt-4">
          More
        </button>
      </div>
      
    </div>
  );
}
