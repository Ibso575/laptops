'use client';
import React from 'react';
import Image from 'next/image';
import { ShoppingCart, Mail, Copy, Heart, CheckCircle2 } from 'lucide-react';
import { Product } from '@/types';
import { saveToWishlist } from '@/lib/supabaseClient';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  viewType?: 'grid' | 'list';
  onWishlistClick?: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, viewType = 'grid' }) => {
  const oldPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
  const isGrid = viewType === 'grid';

  const renderStars = (rating: number) => {
    return (
      <div className="flex text-yellow-400 gap-[1px]">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className={`w-3 h-3 ${star <= Math.round(rating) ? 'fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  if (isGrid) {
    return (
      <div className="group bg-white border border-transparent hover:border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col p-4 relative h-full">
        <div className="absolute top-4 right-4 flex items-center text-green-500 text-[10px] font-bold uppercase gap-1 z-10">
          <CheckCircle2 className="w-3 h-3" />
          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </div>

        <Link href={`/product/${product.id}`} className="relative w-full aspect-square mb-4 flex items-center justify-center cursor-pointer">
          <Image 
            src={product.thumbnail} 
            alt={product.title} 
            fill
            className="object-contain"
          />
        </Link>

        <div className="flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-2">
            {renderStars(product.rating)}
            <span className="text-xs text-gray-400">Reviews ({product.reviews?.length || 4})</span>
          </div>

          <Link href={`/product/${product.id}`} className="text-sm font-semibold mb-2 leading-tight line-clamp-2 h-[40px] hover:text-primary cursor-pointer">
            {product.title}
          </Link>

          <div className="flex flex-col mt-auto mb-4">
            <span className="text-xs text-gray-400 line-through">${oldPrice}</span>
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          </div>

          <div className="flex flex-col w-full gap-3 mt-auto">
            <Link href="/checkout" className="w-full">
              <button className="flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-full transition-colors cursor-pointer w-full py-2 text-xs group-hover:bg-primary group-hover:text-white">
                <ShoppingCart className="w-4 h-4" />
                Continue Shopping
              </button>
            </Link>

            <div className="flex items-center justify-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full">
                <Mail className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full">
                <Copy className="w-4 h-4" />
              </button>
              <button 
                className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full"
                onClick={() => saveToWishlist(product.id)}
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="group bg-white hover:bg-gray-50/50 transition-all duration-300 flex flex-row py-6 border-b border-gray-200 gap-8 relative w-full">
      
      {/* Left: Image & Rating */}
      <div className="w-[200px] flex-shrink-0 flex flex-col items-center">
        <Link href={`/product/${product.id}`} className="relative w-full h-[150px] mb-4 flex items-center justify-center cursor-pointer">
          <Image 
            src={product.thumbnail} 
            alt={product.title} 
            fill
            className="object-contain mix-blend-multiply"
          />
        </Link>
        <div className="flex items-center gap-2">
          {renderStars(product.rating)}
          <span className="text-xs text-gray-400">Reviews ({product.reviews?.length || 4})</span>
        </div>
      </div>

      {/* Middle: Details */}
      <div className="flex-grow flex flex-col justify-center">
        <div className="text-xs text-gray-400 mb-1">
          SKU: {product.sku || `DDU${product.id}`}
        </div>
        <Link href={`/product/${product.id}`} className="text-sm font-semibold mb-2 max-w-[400px] hover:text-primary cursor-pointer leading-relaxed">
          {product.title}
        </Link>
        
        <div className="flex items-center gap-2 mt-4 mb-6">
          <span className="text-xs text-gray-400 line-through">${oldPrice}</span>
          <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/checkout">
            <button className="flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-full transition-colors cursor-pointer px-6 py-2 text-sm">
              <ShoppingCart className="w-4 h-4" />
              Continue Shopping
            </button>
          </Link>
          <div className="flex items-center gap-1">
            <button className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full">
              <Mail className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full">
              <Copy className="w-4 h-4" />
            </button>
            <button 
              className="p-2 text-gray-400 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-gray-200 rounded-full"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Stock */}
      <div className="w-[120px] flex-shrink-0 flex flex-col pt-2 relative">
        <div className="absolute top-0 right-0 flex items-center text-green-500 text-[10px] font-bold uppercase gap-1">
          <CheckCircle2 className="w-3 h-3" />
          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
