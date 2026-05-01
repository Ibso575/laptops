import React from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { ChevronDown, Check } from 'lucide-react';

export const metadata = {
  title: 'Checkout - MSI E-commerce',
  description: 'Checkout process',
};

export default function CheckoutPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Shopping Cart', href: '/cart' },
    { label: 'Checkout Process' }
  ];

  const cartItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=100&h=100',
      name: 'MSI MEG Trident X 10SD-1012AU Intel i7 10700K, 2070 SUPER...',
      price: '$3,799.00',
      qty: 1,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=100&h=100',
      name: 'MSI MEG Trident X 10SD-1012AU Intel i7 10700K, 2070 SUPER...',
      price: '$3,799.00',
      qty: 1,
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 py-8">
        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-8 gap-6">
          <div className="flex items-center gap-6">
            <h1 className="text-4xl font-bold text-[#000000]">Checkout</h1>
            <button className="py-2 px-10 rounded-full border-2 border-[#0156FF] text-[#0156FF] font-bold hover:bg-[#0156FF] hover:text-white transition-colors cursor-pointer text-xs">
              Sign In
            </button>
          </div>
          
          {/* Stepper */}
          <div className="flex items-center w-full lg:w-[450px]">
            <div className="flex flex-col items-center relative">
              <div className="w-6 h-6 rounded-full bg-[#0156FF] flex items-center justify-center text-white z-10 border-2 border-[#0156FF]">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold mt-2 text-[#000000] absolute -bottom-5 whitespace-nowrap">Shipping</span>
            </div>
            
            <div className="flex-grow h-[2px] bg-[#0156FF] mx-1 z-0"></div>
            
            <div className="flex flex-col items-center relative">
              <div className="w-6 h-6 rounded-full border-2 border-[#CACDD8] flex items-center justify-center text-gray-400 bg-white z-10">
                2
              </div>
              <span className="text-[10px] font-bold text-gray-400 mt-2 absolute -bottom-5 whitespace-nowrap">Review & Payments</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          
          {/* Checkout Form Area */}
          <div className="flex-grow max-w-3xl">
            <h2 className="text-xl font-bold mb-6 pb-2 border-b border-[#CACDD8] text-[#000000]">Shipping Address</h2>

            <form className="flex flex-col gap-5 mb-10">
              
              <div>
                <label className="block text-sm font-bold mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input type="email" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
                <p className="text-xs text-gray-500 mt-2">You can create an account after checkout.</p>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Company
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors mb-3 text-sm" required />
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors mb-3 text-sm" />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  State/Province <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full px-4 py-3 border border-[#CACDD8] rounded appearance-none focus:outline-none focus:border-primary transition-colors bg-white text-sm" required>
                    <option value="">Please, select a region, state or province</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Zip/Postal Code <span className="text-red-500">*</span>
                </label>
                <input type="text" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Country <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full px-4 py-3 border border-[#CACDD8] rounded appearance-none focus:outline-none focus:border-primary transition-colors bg-white text-sm" required>
                    <option value="us">United States</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input type="tel" className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm" required />
              </div>

              <div className="mt-4 border-t border-[#CACDD8] pt-8">
                <h3 className="font-bold text-sm mb-4">Standard Rate</h3>
                <label className="flex items-center gap-3 cursor-pointer py-3">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="shippingMethod" className="peer appearance-none w-4 h-4 border-2 border-[#0156FF] rounded-full checked:bg-white transition-all" defaultChecked />
                    <div className="absolute w-2 h-2 bg-[#0156FF] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <span className="text-xs flex-grow text-gray-700">Price may vary depending on the item/destination. Shop Staff will contact you. <span className="font-bold">$21.00</span></span>
                  <span className="font-bold ml-auto text-xs">$21.00</span>
                </label>

                <h3 className="font-bold text-sm mb-4 mt-4">Pickup from store</h3>
                <label className="flex items-center gap-3 cursor-pointer py-3">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="shippingMethod" className="peer appearance-none w-4 h-4 border-2 border-[#CACDD8] rounded-full checked:bg-white transition-all" />
                    <div className="absolute w-2 h-2 bg-[#0156FF] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <span className="text-xs flex-grow text-gray-700">1234 Street Adress City Address, 1234</span>
                  <span className="font-bold ml-auto text-xs">$0.00</span>
                </label>
              </div>

              <div className="mt-8">
                <button type="button" className="bg-[#0156FF] hover:bg-blue-700 text-white font-bold py-3 px-14 rounded-full transition-colors cursor-pointer text-sm">
                  Next
                </button>
              </div>

            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-[450px]">
            <div className="bg-[#F5F7FF] p-8">
              <h2 className="text-2xl font-bold mb-6 text-[#000000]">Order Summary</h2>

              <div className="flex justify-between items-center text-sm font-bold border-b border-[#CACDD8] pb-2 mb-4 text-[#000000]">
                <span>2 Items in Cart</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              <div className="flex flex-col gap-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 relative bg-white flex-shrink-0">
                      <Image src={item.image} alt="Product" fill className="object-contain" />
                    </div>
                    <div className="flex flex-col justify-between py-1">
                      <p className="font-semibold text-[11px] text-gray-800 leading-tight pr-4">{item.name}</p>
                      <div className="text-[11px]">
                        <span className="text-gray-400 font-bold">Qty {item.qty}</span>
                        <span className="font-bold ml-4 text-black">{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

