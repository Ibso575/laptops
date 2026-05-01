import React from 'react';
import Image from 'next/image';

const BrandsBanner = () => {
  const brands = [
    { name: 'ROCCAT', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Roccat_logo.svg/2560px-Roccat_logo.svg.png' },
    { name: 'MSI', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Msi_logo.svg/1024px-Msi_logo.svg.png' },
    { name: 'RAZER', src: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/40/Razer_snake_logo.svg/1200px-Razer_snake_logo.svg.png' },
    { name: 'Thermaltake', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Thermaltake_logo.svg/1200px-Thermaltake_logo.svg.png' },
    { name: 'ADATA', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/ADATA_Logo.svg/1200px-ADATA_Logo.svg.png' },
    { name: 'Hewlett Packard', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/100px-HP_logo_2012.svg.png' },
    { name: 'GIGABYTE', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Gigabyte_Technology_logo.svg/2560px-Gigabyte_Technology_logo.svg.png' },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 py-12 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
      {brands.map((brand) => (
        <div key={brand.name} className="relative h-10 w-24 md:w-32 flex items-center justify-center">
          <Image 
            src={brand.src} 
            alt={brand.name} 
            fill
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
};

export default BrandsBanner;
