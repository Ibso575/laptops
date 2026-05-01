import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { Product } from '@/types';
import Link from 'next/link';
import { Heart, PlusCircle, Mail } from 'lucide-react';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return <div className="p-12 text-center">Product not found</div>;
  }

  const oldPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />

      {/* Secondary Top Bar (formerly sticky) */}
      <div className="w-full bg-white border-b border-gray-200 hidden md:block">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex gap-8 text-sm font-bold text-gray-500">
            <span className="text-black border-b-2 border-primary pb-3 -mb-3 cursor-pointer">About Product</span>
            <span className="hover:text-black cursor-pointer">Details</span>
            <span className="hover:text-black cursor-pointer">Specs</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">On Sale from <span className="font-bold text-xl">${product.price.toFixed(2)}</span></span>
            <input type="number" defaultValue={1} className="w-16 border border-gray-300 rounded-sm px-2 py-1 text-center bg-gray-50 font-semibold" />
            <button className="bg-primary hover:bg-primary-hover text-white font-semibold px-8 py-2 rounded-full transition-colors cursor-pointer text-sm">
              Add to Cart
            </button>
            <Link href="/checkout">
              <button className="bg-black hover:bg-gray-800 text-white font-semibold px-8 py-2 rounded-full transition-colors cursor-pointer text-sm">
                Continue Shopping
              </button>
            </Link>
            <button className="bg-[#ffc439] hover:bg-[#ffb400] text-[#003087] font-bold px-8 py-2 rounded-full transition-colors cursor-pointer flex items-center gap-1 italic text-lg">
              PayPal
            </button>
          </div>
        </div>
      </div>

      <main className="flex-grow w-full">
        
        {/* Main Product Info */}
        <div className="bg-gray-50/30">
          <div className="max-w-[1400px] mx-auto px-4 py-8 flex flex-col md:flex-row gap-12">
            
            {/* Left Content */}
            <div className="flex-1 max-w-[600px] pt-8">
              {/* Breadcrumbs */}
              <div className="text-xs text-gray-500 mb-6 flex items-center gap-2">
                <span>Home</span>
                <span>&gt;</span>
                <span>Laptops</span>
                <span>&gt;</span>
                <span className="text-gray-400">MSI WS Series</span>
              </div>

              <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
              <Link href="#" className="text-primary text-xs hover:underline mb-6 block font-semibold">
                Be the first to review this product
              </Link>

              <div className="text-sm text-gray-600 space-y-2 mb-8 leading-relaxed max-w-[500px]">
                {/* Simulated specs based on description */}
                <p>{product.description}</p>
                <p>• Brand: {product.brand}</p>
                <p>• Category: {product.category}</p>
                <p>• Stock: {product.stock} units available</p>
                <p>• Rating: {product.rating} / 5</p>
                <p>• 3 Years Warranty</p>
              </div>

              {/* Color Options */}
              <div className="flex gap-4 items-center mb-12">
                 <div className="w-6 h-6 rounded-full bg-gray-800 border-2 border-white ring-2 ring-primary cursor-pointer shadow-sm" />
                 <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white ring-1 ring-gray-300 cursor-pointer shadow-sm" />
                 <div className="w-6 h-6 rounded-full bg-black border-2 border-white ring-1 ring-gray-300 cursor-pointer shadow-sm" />
              </div>

              <div className="flex justify-between items-center w-full text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Have a Question?</span>
                  <a href="#" className="text-primary hover:underline">Contact Us</a>
                </div>
                <div className="text-gray-400">SKU: {product.sku || `DDU${product.id}`}</div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="bg-primary hover:bg-primary-hover text-white font-semibold px-10 py-3 rounded-full transition-colors cursor-pointer text-sm">
                  Add to Cart
                </button>
                <Link href="/checkout">
                  <button className="bg-black hover:bg-gray-800 text-white font-semibold px-10 py-3 rounded-full transition-colors cursor-pointer text-sm">
                    Continue Shopping
                  </button>
                </Link>
              </div>

              <div className="mt-8 font-bold text-sm cursor-pointer hover:text-primary transition-colors flex items-center gap-2">
                + MORE INFORMATION
              </div>
            </div>

            {/* Right Image area */}
            <div className="flex-1 flex flex-col items-center justify-center relative min-h-[400px]">
               {/* Floating Actions */}
               <div className="absolute left-0 top-12 flex flex-col gap-3 z-10">
                 <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full text-gray-400 hover:text-primary transition-colors cursor-pointer bg-white shadow-sm">
                   <Heart className="w-4 h-4" />
                 </button>
                 <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full text-gray-400 hover:text-primary transition-colors cursor-pointer bg-white shadow-sm">
                   <PlusCircle className="w-4 h-4" />
                 </button>
                 <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full text-gray-400 hover:text-primary transition-colors cursor-pointer bg-white shadow-sm">
                   <Mail className="w-4 h-4" />
                 </button>
               </div>

               <div className="relative w-full max-w-[400px] aspect-square">
                 <Image 
                   src={product.images[0] || product.thumbnail} 
                   alt={product.title} 
                   fill
                   className="object-contain"
                   priority
                 />
               </div>
               
               {/* Zip Info */}
               <div className="mt-8 flex items-center gap-2 text-sm text-gray-700 w-full justify-center">
                 <span className="font-bold text-blue-900 italic flex items-center text-lg">
                   zip <span className="text-gray-400 font-normal mx-2 text-base">|</span>
                 </span>
                 <span>own it now, up to 6 months<br/>interest free <a href="#" className="text-blue-500 hover:underline">learn more</a></span>
               </div>
               
               {/* Image Dots */}
               <div className="mt-8 flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary" />
                 <div className="w-2 h-2 rounded-full bg-gray-300" />
                 <div className="w-2 h-2 rounded-full bg-gray-300" />
               </div>
            </div>
          </div>
        </div>

        {/* Outplay the Competition Section */}
        <div className="w-full bg-black text-white relative min-h-[400px] overflow-hidden flex items-center">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-overlay" />
           <div className="max-w-[1400px] mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-12 relative z-10 w-full">
              <div className="flex-1 max-w-[450px]">
                <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">Outplay the Competition</h2>
                <p className="text-sm text-gray-300 leading-relaxed mb-8">
                  Experience a 40% boost in computing from last generation. MSI Desktop equips the 10th Gen. Intel® Core™ i7 processor with the upmost computing power to bring you an unparalleled gaming experience.
                </p>
                <p className="text-xs text-gray-500">*Performance compared to i7-9700. Specs varies by model.</p>
                <div className="flex gap-2 mt-8">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <div className="w-2 h-2 rounded-full bg-gray-500" />
                  <div className="w-2 h-2 rounded-full bg-gray-500" />
                </div>
              </div>
              <div className="flex-1 relative w-full aspect-video flex justify-center items-center">
                 {/* Dummy Image for CPU */}
                 <div className="bg-gradient-to-br from-blue-600 to-cyan-400 p-8 rounded-lg shadow-[0_0_50px_rgba(0,100,255,0.3)] transform rotate-12 hover:rotate-0 transition-transform duration-500">
                    <div className="text-center">
                      <span className="text-2xl font-bold">intel</span>
                      <h3 className="text-4xl font-extrabold mt-2">CORE i7</h3>
                      <p className="text-sm mt-1">10TH GEN</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Support Section */}
        <div className="w-full bg-gray-100 flex flex-col md:flex-row min-h-[300px]">
          <div className="flex-1 flex flex-col justify-center px-4 md:px-24 py-12 gap-4">
             <div className="bg-white px-6 py-4 flex justify-between items-center cursor-pointer shadow-sm">
                <span className="font-semibold text-sm">Product Support</span>
                <span className="text-primary font-bold">→</span>
             </div>
             <div className="bg-white px-6 py-4 flex justify-between items-center cursor-pointer shadow-sm">
                <span className="font-semibold text-sm">FAQ</span>
                <span className="text-primary font-bold">→</span>
             </div>
             <div className="bg-white px-6 py-4 flex justify-between items-center cursor-pointer shadow-sm">
                <span className="font-semibold text-sm">Our Buyer Guide</span>
                <span className="text-primary font-bold">→</span>
             </div>
          </div>
          <div className="flex-1 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center" />
        </div>

        {/* Features Section */}
        <div className="w-full bg-[#111] text-white py-20 px-4 flex flex-col items-center text-center">
          <h2 className="text-3xl font-semibold mb-4">Features</h2>
          <p className="text-sm text-gray-400 max-w-[400px] mb-16 leading-relaxed">
            The MPG series brings out the best in gamers by allowing full expression in color with advanced RGB lighting control and synchronization.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 max-w-[1000px] mx-auto">
             {/* Feature 1 */}
             <div className="flex flex-col items-center">
               <div className="w-32 h-32 rounded-full border-2 border-gray-700 flex items-center justify-center mb-6">
                 <span className="text-3xl font-bold">intel</span>
               </div>
               <p className="text-xs text-gray-400 leading-relaxed">
                 <strong className="text-white">Intel® Core™ i7</strong> processor with the upmost computing power to bring you an unparalleled gaming experience.
               </p>
             </div>
             {/* Feature 2 */}
             <div className="flex flex-col items-center">
               <div className="w-32 h-32 rounded-full border-2 border-gray-700 flex items-center justify-center mb-6">
                 <span className="text-green-500 font-bold text-2xl">RTX</span>
               </div>
               <p className="text-xs text-gray-400 leading-relaxed">
                 The new <strong className="text-white">GeForce® RTX SUPER™</strong> Series has more cores and higher clocks for superfast performance compared to previous-gen GPUs.
               </p>
             </div>
             {/* Feature 3 */}
             <div className="flex flex-col items-center">
               <div className="w-32 h-32 rounded-full border-2 border-gray-700 flex items-center justify-center mb-6">
                 <span className="font-bold text-xl">SSD</span>
               </div>
               <p className="text-xs text-gray-400 leading-relaxed">
                 Unleash the full potential with the latest <strong className="text-white">SSD technology</strong>, the NVM Express. 6 times faster than traditional SATA SSD.
               </p>
             </div>
             {/* Feature 4 */}
             <div className="flex flex-col items-center">
               <div className="w-32 h-32 rounded-full border-2 border-gray-700 flex items-center justify-center mb-6">
                 <span className="font-bold text-xl">DDR4</span>
               </div>
               <p className="text-xs text-gray-400 leading-relaxed">
                 Featuring the latest <strong className="text-white">10th Gen Intel® Core™</strong> processors, memory can support up to DDR4 2933MHz to delivers an unprecedented gaming experience.
               </p>
             </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
