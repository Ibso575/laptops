import React from 'react';
import Image from 'next/image';

const InstagramSection = () => {
  const posts = [
    { id: 1, image: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=500&h=400&fit=crop', text: 'If you’ve recently made a desktop PC or laptop purchase, you might want to consider adding a premium gaming monitor.' },
    { id: 2, image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=400&fit=crop', text: 'Have you recently made a desktop PC or laptop purchase? Then you must get this awesome stuff.' },
    { id: 3, image: 'https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?w=500&h=400&fit=crop', text: 'If you’ve recently made a desktop PC or laptop purchase, you might want to consider adding a premium gaming monitor.' },
    { id: 4, image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&h=400&fit=crop', text: 'If you’ve recently made a desktop PC or laptop purchase, you might want to consider adding a premium gaming monitor.' },
    { id: 5, image: 'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?w=500&h=400&fit=crop', text: 'If you’ve recently made a desktop PC or laptop purchase, you might want to consider adding a premium gaming monitor.' },
    { id: 6, image: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?w=500&h=400&fit=crop', text: 'If you’ve recently made a desktop PC or laptop purchase, you might want to consider adding a premium gaming monitor.' },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 py-12 font-sans">
      <h2 className="text-xl font-bold text-gray-900 mb-8">Follow us on Instagram for News, Offers & More</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="flex flex-col group cursor-pointer">
            <div className="relative w-full aspect-square overflow-hidden rounded-sm mb-3">
              <Image 
                src={post.image}
                alt={`Instagram post ${post.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">Instagram</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center line-clamp-3 leading-relaxed">
              {post.text}
            </p>
            <span className="text-[10px] text-gray-400 text-center mt-2">01.09.2023</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstagramSection;
