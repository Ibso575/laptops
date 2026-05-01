import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FilterSidebar from '@/components/FilterSidebar';
import Breadcrumb from '@/components/Breadcrumb';
import ProductList from './ProductList';
import { Product } from '@/types';

// Fetch data from DummyJSON and filter it
async function getProducts(searchParams: any): Promise<{ products: Product[], total: number }> {
  try {
    const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page, 10) : 1;
    const sort = typeof searchParams.sort === 'string' ? searchParams.sort : 'Position';
    const limit = 5;
    
    // Fetch a larger set to allow meaningful filtering
    const res = await fetch(`https://dummyjson.com/products/category/laptops?limit=50`, { cache: 'no-store' });
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    let products = data.products as Product[];

    // Apply Category Filter
    if (searchParams.category) {
      const categories = searchParams.category.split(',');
      // Simulated filtering logic since DummyJSON categories don't match exactly
      // In a real app, this would be a backend query
      products = products.filter(p => categories.some((c: string) => p.title.toLowerCase().includes(c.toLowerCase().split(' ')[0])));
    }

    // Apply Price Filter
    if (searchParams.price) {
      const priceRanges = searchParams.price.split(',');
      products = products.filter(p => {
        return priceRanges.some((range: string) => {
          if (range.includes('And Above')) return p.price >= 7000;
          const [min, max] = range.replace(/\$|,/g, '').split(' - ').map(Number);
          return p.price >= min && p.price <= max;
        });
      });
    }

    // Apply Sorting
    if (sort === 'Price') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'Name') {
      products.sort((a, b) => a.title.localeCompare(b.title));
    }

    const total = products.length;
    const skip = (page - 1) * limit;
    const paginatedProducts = products.slice(skip, skip + limit);

    return { products: paginatedProducts, total };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { products: [], total: 0 };
  }
}

export default async function LaptopsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const page = typeof resolvedSearchParams.page === 'string' ? parseInt(resolvedSearchParams.page, 10) : 1;
  const sort = typeof resolvedSearchParams.sort === 'string' ? resolvedSearchParams.sort : 'Position';
  const view = typeof resolvedSearchParams.view === 'string' ? resolvedSearchParams.view : 'list';

  const { products, total } = await getProducts(resolvedSearchParams);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-black">
      <Header />

      {/* Banner */}
      <div className="w-full bg-black hidden md:block">
        <div className="max-w-[1400px] mx-auto">
          <div className="w-full h-[100px] bg-gradient-to-r from-gray-900 to-black text-white flex items-center justify-between px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1000&auto=format&fit=crop')] opacity-30 mix-blend-overlay" />
            <div className="relative z-10 flex items-center gap-4">
              <span className="text-3xl font-bold tracking-widest text-blue-500">ASUS</span>
              <span className="text-3xl font-extrabold italic text-yellow-500">TUF GAMING</span>
            </div>
            <div className="relative z-10 text-right">
              <div className="text-xl font-bold uppercase">High Performance At An Affordable Price</div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow w-full max-w-[1400px] mx-auto px-4 py-6">

        {/* Breadcrumb */}
        <div className="text-xs text-gray-500 mb-6 flex items-center gap-2">
          <span>Home</span>
          <span>&gt;</span>
          <span className="text-black">Laptops</span>
          <span>&gt;</span>
          <span>Everyday Use Notebooks</span>
          <span>&gt;</span>
          <span>MSI Prestige Series</span>
          <span>&gt;</span>
          <span className="text-gray-400">MSI WS Series</span>
        </div>

        <h1 className="text-3xl font-bold mb-8">MSI PS Series ({total})</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="flex items-center gap-2 mb-6 cursor-pointer font-semibold text-sm hover:text-primary transition-colors">
              &lt; Back
            </div>
            <FilterSidebar />
          </div>

          {/* Product Content */}
          <div className="flex-grow">
            <ProductList
              initialProducts={products}
              total={total}
              currentPage={page}
              initialView={view as 'list' | 'grid'}
              initialSort={sort}
            />
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
