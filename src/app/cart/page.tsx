'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';
import { X, Edit2, ChevronDown, ChevronUp } from 'lucide-react';

export default function CartPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Shopping Cart' }
  ];

  const initialItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=200&h=200',
      name: 'MSI MEG Trident X 10SD-1012AU Intel i7 10700K, 2070 SUPER, 32GB RAM, 1TB SSD, Windows 10 Home, Gaming Keyboard and Mouse 3 Years Warranty',
      price: 4349.00,
      qty: 1,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=200&h=200',
      name: 'MSI MEG Trident X 10SD-1012AU Intel i7 10700K, 2070 SUPER, 32GB RAM, 1TB SSD, Windows 10 Home, Gaming Keyboard and Mouse 3 Years Warranty',
      price: 4349.00,
      qty: 1,
    }
  ];

  const [cartItems, setCartItems] = useState(initialItems);

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setCartItems([]);
    }
  };

  const updateQty = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 py-8">
        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <h1 className="text-4xl font-bold mb-8 text-[#000000]">Shopping Cart</h1>

        <div className="flex flex-col gap-8">
          
          {/* Cart Items Area */}
          <div className="w-full">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center gap-6">
                <p className="text-xl text-gray-500">Your cart is empty</p>
                <Link href="/laptops">
                  <button className="bg-[#0156FF] text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors cursor-pointer">
                    Go Shopping
                  </button>
                </Link>
              </div>
            ) : (
              <>
                {/* Table Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-[#CACDD8] font-bold text-sm text-[#000000]">
                  <div className="col-span-6">Item</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-center">Subtotal</div>
                </div>

                {/* Cart Items */}
                <div className="flex flex-col">
                  {cartItems.map((item) => (
                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-[#CACDD8] items-center">
                      
                      {/* Item Details */}
                      <div className="col-span-1 md:col-span-6 flex gap-6">
                        <div className="w-32 h-32 relative flex-shrink-0 bg-white">
                          <Image 
                            src={item.image} 
                            alt="Product Image" 
                            fill 
                            className="object-contain"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-sm text-[#000000] leading-relaxed max-w-[400px]">
                            {item.name}
                          </p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-1 md:col-span-2 font-bold text-sm text-[#000000] md:text-center">
                        <span className="md:hidden text-gray-500 font-normal mr-2">Price:</span>
                        ${item.price.toLocaleString()}
                      </div>

                      {/* Qty */}
                      <div className="col-span-1 md:col-span-2 flex justify-center">
                        <div className="flex items-center bg-[#F5F7FF] rounded-md px-3 py-2 border border-[#CACDD8] w-20 justify-between">
                          <span className="text-sm font-bold">{item.qty}</span>
                          <div className="flex flex-col text-[10px]">
                            <ChevronUp className="w-3 h-3 cursor-pointer hover:text-primary" onClick={() => updateQty(item.id, 1)} />
                            <ChevronDown className="w-3 h-3 cursor-pointer hover:text-primary" onClick={() => updateQty(item.id, -1)} />
                          </div>
                        </div>
                      </div>

                      {/* Subtotal & Actions */}
                      <div className="col-span-1 md:col-span-2 flex items-center justify-between md:justify-around">
                        <div className="font-bold text-sm text-[#000000]">
                          <span className="md:hidden text-gray-500 font-normal mr-2">Subtotal:</span>
                          ${(item.price * item.qty).toLocaleString()}
                        </div>
                        <div className="flex flex-col gap-3">
                          <button 
                            className="w-7 h-7 rounded-full border border-[#CACDD8] flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition-colors cursor-pointer"
                            onClick={() => removeItem(item.id)}
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <button className="w-7 h-7 rounded-full border border-[#CACDD8] flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors cursor-pointer">
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-between items-center gap-4 mt-8">
                  <div className="flex gap-4 w-full md:w-auto">
                    <Link href="/checkout" className="flex-1 md:flex-none">
                      <button className="w-full py-2.5 px-8 rounded-full border-2 border-[#CACDD8] text-gray-500 font-bold hover:bg-gray-50 transition-colors cursor-pointer text-sm">
                        Continue Shopping
                      </button>
                    </Link>
                    <button 
                      className="flex-1 md:flex-none py-2.5 px-8 rounded-full bg-black text-white font-bold hover:bg-gray-800 transition-colors cursor-pointer text-sm"
                      onClick={clearCart}
                    >
                      Clear Shopping Cart
                    </button>
                  </div>
                  <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none py-2.5 px-8 rounded-full bg-black text-white font-bold hover:bg-gray-800 transition-colors cursor-pointer text-sm">
                      Update Shopping Cart
                    </button>
                    <Link href="/checkout" className="flex-1 md:flex-none">
                      <button className="w-full py-2.5 px-12 rounded-full bg-[#0156FF] text-white font-bold hover:bg-blue-700 transition-colors cursor-pointer text-sm">
                        Proceed to Checkout
                      </button>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

